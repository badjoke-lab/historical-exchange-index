import assert from 'node:assert/strict';
import { RSS_RETRY_DELAYS_MS, fetchGoogleNewsRss, retryDelayMs } from './adapters/rss-google-news.mjs';

const queryMeta = { query: 'crypto exchange suspends withdrawals', category: 'withdrawal', likely_event_types: [] };
const rss = '<rss><channel><item><title>Exchange suspends withdrawals</title><link>https://example.com/a</link><pubDate>Mon, 21 Dec 2026 00:00:00 GMT</pubDate><description>d</description><source url="https://example.com">Example</source></item></channel></rss>';
const response = (status, { body = '', headers = {} } = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  statusText: status === 429 ? 'Too Many Requests' : 'Status',
  headers: { get: (name) => headers[name.toLowerCase()] ?? null },
  text: async () => body,
});

function harness(steps) {
  const slept = [];
  let calls = 0;
  return {
    slept,
    get calls() { return calls; },
    options: {
      sleepImpl: async (ms) => { slept.push(ms); },
      fetchImpl: async () => {
        const step = steps[Math.min(calls, steps.length - 1)];
        calls += 1;
        if (step instanceof Error) throw step;
        return step;
      },
    },
  };
}

// The 2026-12-14 and 2026-12-21 shape: refused in the middle of a run whose
// other queries succeed, then served normally a moment later.
{
  const h = harness([response(429), response(429), response(200, { body: rss })]);
  const result = await fetchGoogleNewsRss(queryMeta, h.options);
  assert.equal(result.error, null);
  assert.equal(result.items.length, 1);
  assert.equal(result.attempts, 3);
  assert.deepEqual(h.slept, RSS_RETRY_DELAYS_MS.slice(0, 2));
}

// Retry-After is honoured, and capped so a hostile header cannot stall the job.
{
  const h = harness([response(429, { headers: { 'retry-after': '9' } }), response(200, { body: rss })]);
  await fetchGoogleNewsRss(queryMeta, h.options);
  assert.deepEqual(h.slept, [9000]);
  assert.equal(retryDelayMs(response(429, { headers: { 'retry-after': '99999' } }), 0), 60000);
}

// A query that never comes back still fails, so the completion gate keeps
// its meaning and a genuinely broken source is not papered over.
{
  const h = harness([response(429)]);
  const result = await fetchGoogleNewsRss(queryMeta, h.options);
  assert.match(result.error, /^HTTP 429/);
  assert.equal(result.items.length, 0);
  assert.equal(result.attempts, RSS_RETRY_DELAYS_MS.length + 1);
}

// A non-transient status is not retried at all.
{
  const h = harness([response(404)]);
  const result = await fetchGoogleNewsRss(queryMeta, h.options);
  assert.match(result.error, /^HTTP 404/);
  assert.equal(h.calls, 1);
  assert.deepEqual(h.slept, []);
}

// Timeouts and dropped connections get the same retries as a rate limit.
{
  const h = harness([new Error('The operation was aborted'), response(503), response(200, { body: rss })]);
  const result = await fetchGoogleNewsRss(queryMeta, h.options);
  assert.equal(result.error, null);
  assert.equal(result.attempts, 3);
}

console.log('RSS retry tests passed: rate limit recovery, Retry-After, persistent failure, non-transient status, network error.');
