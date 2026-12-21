const DEFAULT_TIMEOUT_MS = 15000;

function decodeXml(value) {
  return String(value || '')
    .replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function stripHtml(value) {
  return decodeXml(value).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function getTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXml(match[1]) : '';
}

function getSource(block) {
  const match = block.match(/<source(?:\s+url="([^"]*)")?[^>]*>([\s\S]*?)<\/source>/i);
  if (!match) return { name: 'unknown', url: '' };
  return { name: decodeXml(match[2]) || 'unknown', url: decodeXml(match[1] || '') };
}

function controllerWithTimeout(timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  return { controller, timeout };
}

function parseRssItems(xml, queryMeta) {
  const itemBlocks = [...String(xml || '').matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((match) => match[1]);
  return itemBlocks.map((block) => {
    const source = getSource(block);
    const link = getTag(block, 'link');
    const pubDate = getTag(block, 'pubDate');
    return {
      title: stripHtml(getTag(block, 'title')),
      url: link,
      source_name: source.name,
      source_url: source.url,
      published_at: pubDate ? new Date(pubDate).toISOString() : null,
      snippet: stripHtml(getTag(block, 'description')),
      query: queryMeta.query,
      query_category: queryMeta.category,
      likely_event_types: queryMeta.likely_event_types || [],
    };
  }).filter((item) => item.title || item.url);
}

// The scheduled run sends its news and regulatory queries to one host back
// to back, and that host answers some of them with HTTP 429. On 2026-12-14
// three queries were refused and on 2026-12-21 four were, in the middle of
// runs whose other forty-odd queries succeeded. A single refused query marks
// the monitor degraded, the completion check then fails the job, and the
// monitoring pull request is skipped — so a momentary rate limit threw away
// the whole week's findings twice, leaving only a 14-day artifact.
//
// The fix is to ask more politely, not to accept a degraded run: queries are
// paced (see fetchQueryGroup), and a rate-limited or transiently failing
// query is retried with backoff, honouring Retry-After when the host sends
// one. A query that still fails after its retries is reported exactly as
// before, so the completion gate keeps its meaning.
export const RSS_RETRY_DELAYS_MS = [2000, 6000, 15000];
const MAX_RETRY_AFTER_MS = 60000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isRetryableStatus(status) {
  return status === 429 || status === 408 || (status >= 500 && status <= 599);
}

export function retryDelayMs(response, attempt) {
  const header = response?.headers?.get?.('retry-after');
  if (header) {
    const seconds = Number(header);
    if (Number.isFinite(seconds) && seconds >= 0) return Math.min(seconds * 1000, MAX_RETRY_AFTER_MS);
    const at = Date.parse(header);
    if (Number.isFinite(at)) return Math.min(Math.max(at - Date.now(), 0), MAX_RETRY_AFTER_MS);
  }
  return RSS_RETRY_DELAYS_MS[Math.min(attempt, RSS_RETRY_DELAYS_MS.length - 1)];
}

export async function fetchGoogleNewsRss(queryMeta, options = {}) {
  const fetchImpl = options.fetchImpl || fetch;
  const sleepImpl = options.sleepImpl || sleep;
  const encoded = encodeURIComponent(queryMeta.query);
  const url = `https://news.google.com/rss/search?q=${encoded}&hl=en-US&gl=US&ceid=US:en`;
  let lastError = null;

  for (let attempt = 0; attempt <= RSS_RETRY_DELAYS_MS.length; attempt += 1) {
    const { controller, timeout } = controllerWithTimeout();
    try {
      const response = await fetchImpl(url, {
        signal: controller.signal,
        headers: { 'user-agent': 'HEI-Monitoring/0.1' },
      });
      if (!response.ok) {
        lastError = `HTTP ${response.status} ${response.statusText}`;
        if (isRetryableStatus(response.status) && attempt < RSS_RETRY_DELAYS_MS.length) {
          await sleepImpl(retryDelayMs(response, attempt));
          continue;
        }
        return { items: [], error: lastError, url, attempts: attempt + 1 };
      }
      const xml = await response.text();
      return { items: parseRssItems(xml, queryMeta), error: null, url, attempts: attempt + 1 };
    } catch (error) {
      // A timeout or a dropped connection is as transient as a 429, and it
      // costs the run just as much, so it gets the same retries.
      lastError = error?.message || String(error);
      if (attempt < RSS_RETRY_DELAYS_MS.length) {
        await sleepImpl(RSS_RETRY_DELAYS_MS[attempt]);
        continue;
      }
      return { items: [], error: lastError, url, attempts: attempt + 1 };
    } finally {
      clearTimeout(timeout);
    }
  }

  return { items: [], error: lastError, url, attempts: RSS_RETRY_DELAYS_MS.length + 1 };
}
