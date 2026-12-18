import type { Metadata } from 'next'
import { loadEntities } from '../../lib/data/load-entities'
import { loadEvents } from '../../lib/data/load-events'
import { loadEvidence } from '../../lib/data/load-evidence'
import { CONTACT_HREF } from '../../lib/site-constants'

export const metadata: Metadata = {
  title: 'Data use for organisations',
  description:
    'How organisations can use Historical Exchange Index data, including custom research scoped and quoted enquiry by enquiry. The free public registry stays free; API access is on hold pending demand.',
  alternates: {
    canonical: '/data-use/',
  },
}

function formatCount(value: number): string {
  return value.toLocaleString('en-US')
}

export default function DataUsePage() {
  // Counts come from the same reviewed registry the public pages and
  // machine-readable files are built from, so this page cannot drift
  // behind the data the way hand-written figures did.
  const entities = loadEntities()
  const events = loadEvents()
  const evidence = loadEvidence()
  const launchDateKnown = entities.filter((entity) => entity.launch_date).length
  const deathDateKnown = entities.filter((entity) => entity.death_date).length
  const undatedEvents = events.filter((event) => !event.event_date).length

  return (
    <main className="longform">
      <section className="panel longform-panel">
        <p className="muted">Data use</p>
        <h1 style={{ marginTop: 0, fontSize: '34px' }}>Data use for organisations</h1>
        <p className="muted" style={{ lineHeight: 1.75, maxWidth: '80ch' }}>
          Historical Exchange Index (HEI) is a reviewed historical registry of crypto exchanges:{' '}
          {formatCount(entities.length)} exchange entities, {formatCount(events.length)} timeline events, and{' '}
          {formatCount(evidence.length)} evidence records. This page explains what organisations can use, what
          stays free, what a paid engagement adds, and how to ask. Custom research enquiries are welcome for
          scoping, as described below. There is no catalogue product and no published price list: scope, price,
          and terms are agreed in writing for each enquiry before any work starts, and commercial terms for a
          packaged dataset have not been finalised.
        </p>
      </section>

      <section className="panel longform-panel">
        <div className="section" style={{ borderTop: 'none', paddingTop: 0 }}>
          <h2>Formats, in priority order</h2>
          <div className="fact-grid">
            <div className="fact">
              <div className="k">Periodic reports</div>
              <div className="v">Quarterly and annual reports on launches, shutdowns, and service restrictions, with deeper breakdowns than the public statistics pages and the underlying tables included.</div>
            </div>
            <div className="fact">
              <div className="k">Custom research</div>
              <div className="v">A scoped cut of the registry — for example, exchanges that exited under regulatory action in a period or jurisdiction — delivered with the evidence list behind every row.</div>
            </div>
            <div className="fact">
              <div className="k">Data files</div>
              <div className="v">Documented CSV and JSON snapshots of the exchanges, events, and evidence tables, joined by stable IDs, with a schema definition and revision notes.</div>
            </div>
            <div className="fact">
              <div className="k">API — on hold</div>
              <div className="v">API access and complex billing systems are on hold until demand is confirmed. HEI is a historical registry, not a real-time monitoring feed, and no API is offered today.</div>
            </div>
          </div>
          <p className="muted" style={{ margin: '18px 0 0', lineHeight: 1.75 }}>
            A worked sample of the detailed breakdowns is published so the depth is visible before any
            engagement: <a href="/data-use/sample/">Sample report: detailed breakdowns</a> — by business type,
            recorded death reason, jurisdiction, regulatory action, and lifespan, with scope and missing data
            stated.
          </p>
        </div>

        <div className="section">
          <h2>Custom research</h2>
          <p className="muted" style={{ marginTop: 0, lineHeight: 1.75 }}>
            Custom research answers one historical question at a time, using the reviewed registry and the
            evidence behind it. The work being paid for is the labour and the organisation — deciding what the
            question actually covers, cutting the registry to that scope, checking the rows against their
            sources, and presenting the result with its definitions and its gaps stated. The underlying facts
            are already public and stay public; an engagement does not buy exclusive access to them, and it
            never buys a change to a record.
          </p>
          <div className="fact-grid">
            <div className="fact">
              <div className="k">Scoped extracts, with evidence</div>
              <div className="v">The exchanges and events that match a period, jurisdiction, event type, or theme — for example, exits under regulatory action in a given period, or shutdowns in one country — with the evidence list behind every row, so each line can be traced to an official statement, a court or regulatory document, or an archived page rather than taken on trust.</div>
            </div>
            <div className="fact">
              <div className="k">Operator timelines</div>
              <div className="v">The dated lifecycle of named operators, in order: launch, restrictions, incidents, rebrands, acquisitions, and closure, including predecessor and successor links where the registry records them. Useful when a coverage list, a counterparty file, or a story needs to know what happened to a specific set of venues and when.</div>
            </div>
            <div className="fact">
              <div className="k">Background counts</div>
              <div className="v">How many times something has happened, and under what causes, with the distinctions that are easy to get wrong kept intact — closure events versus closed businesses, announced versus effective shutdowns, and exits by recorded reason. Every count states its population and its missing data.</div>
            </div>
            <div className="fact">
              <div className="k">Coverage reconciliation</div>
              <div className="v">A venue list you supply, checked against the registry: which venues are recorded as active, limited, closed, rebranded, or acquired, what changed and when, and which names the registry does not cover at all. Names with no reviewed record are reported as uncovered, not guessed at.</div>
            </div>
          </div>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            <strong>What you receive.</strong> A readable report that states the question, the scope, the
            definitions used, and what the data cannot support, together with the underlying tables as CSV and
            JSON joined by the stable IDs described in the data specification below, the evidence list with
            source and archived URLs, and a manifest recording the scope, the generation date, the record
            counts, and the missing data in the cut. Formats are confirmed when the scope is agreed; there is
            no API and no dashboard to log into.
          </p>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            <strong>How an enquiry proceeds.</strong> First, you describe the question through the private
            contact form. Second, HEI checks the scope against the reviewed registry and tells you plainly what
            the data can and cannot support, including where coverage is thin or dates are missing; a request
            the evidence does not support is declined or narrowed rather than padded out. Third, you receive a
            quote for that specific scope, covering the deliverables and an indicative timeline, before you
            commit to anything. Work starts only once scope, price, and terms are agreed in writing. If the
            scope check shows the public pages already answer your question, HEI will say so and point to them.
          </p>
          <p className="muted" style={{ margin: 0, lineHeight: 1.75 }}>
            <strong>Price.</strong> There is no published price list, because the work depends entirely on the
            cut: a narrow extract for one period is a small engagement, while reconciling a long venue list or
            building timelines for many operators is not. Each enquiry is quoted on its scope, and the quote is
            the price for that engagement — no figure on this page, and no range in HEI planning material, is a
            standing offer. How you intend to use the result belongs in the enquiry, because use and
            redistribution terms are part of what a quote has to settle; those terms are agreed per engagement
            and are not finalised here. HEI does not take on real-time monitoring, trading or price data,
            KYT/AML work, or legal advice, and custom research cannot turn the registry into a census: it
            reports what the reviewed evidence supports, with the gaps left visible.
          </p>
        </div>

        <div className="section">
          <h2>What is free, and what a paid engagement adds</h2>
          <p className="muted" style={{ marginTop: 0, lineHeight: 1.75 }}>
            Free, and staying free: the registry website, exchange record pages, the statistics and annual
            statistics pages, the methodology page, and the public machine-readable data files. Material already
            published is not moved behind a paywall.
          </p>
          <p className="muted" style={{ margin: 0, lineHeight: 1.75 }}>
            A paid engagement only adds work and packaging on top of that public base: normalised bulk
            snapshots and deltas in the documented schema, deeper cuts of the history, the detailed version of a
            periodic report, and the labour of a custom research request. The repository software is under the
            MIT License (see the LICENSE file in the public repository); that licence covers the software, and
            this page does not change the terms of anything already published. Commercial terms for a future
            packaged dataset have not been finalised.
          </p>
        </div>

        <div className="section">
          <h2>Data specification</h2>
          <p className="muted" style={{ marginTop: 0, lineHeight: 1.75 }}>
            Three joined tables. Exchanges: id, slug, canonical name, aliases, type, status, death reason, launch
            date, death date, country or origin, original official domain, official URL status, archived URL,
            confidence, last verified date, predecessor and successor IDs. Events: id, exchange ID and slug,
            event type, event date, title, description, confidence, impact level, status effect, source count,
            sort order. Evidence: id, exchange ID and slug, event ID, source type, title, URL, publisher,
            published date, archived URL, accessed date, reliability, and claim scope. A manifest records the
            schema version, generation time, record counts, and file hashes.
          </p>
        </div>

        <div className="section">
          <h2>Coverage, updates, and missing data</h2>
          <div className="fact-grid">
            <div className="fact">
              <div className="k">Scope</div>
              <div className="v">{formatCount(entities.length)} entities, {formatCount(events.length)} events, and {formatCount(evidence.length)} evidence records. HEI is an evidence-based registry assembled by this project, not a census of every exchange that has ever existed.</div>
            </div>
            <div className="fact">
              <div className="k">Missing data, shown openly</div>
              <div className="v">A launch date is recorded for {formatCount(launchDateKnown)} of {formatCount(entities.length)} entities, so {formatCount(entities.length - launchDateKnown)} entities are excluded from launch-by-year counts. A death date is recorded for {formatCount(deathDateKnown)} entities. {formatCount(undatedEvents)} of {formatCount(events.length)} events have no recorded event date. Unknown values stay unknown instead of being forced.</div>
            </div>
            <div className="fact">
              <div className="k">Update frequency</div>
              <div className="v">The registry is updated as records are reviewed; the public site and data files are regenerated from the reviewed registry. Packaged snapshots for an engagement would be dated, with revisions tracked between snapshots.</div>
            </div>
            <div className="fact">
              <div className="k">Not real-time</div>
              <div className="v">HEI does not provide live monitoring, trading data, prices, or a KYT/AML feed. It answers historical questions: what existed, what happened to it, and what evidence supports that.</div>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>Editorial independence</h2>
          <p className="muted" style={{ margin: 0, lineHeight: 1.75 }}>
            Payment never changes a record. Inclusion, status, classification, and descriptions are decided by
            evidence and review only, for paying and non-paying readers alike. Requests to remove or soften an
            unfavourable record are not accepted; corrections are reviewed on the same evidence standard whoever
            submits them.
          </p>
        </div>

        <div className="section">
          <h2>Ask about data use</h2>
          <p className="muted" style={{ marginTop: 0, lineHeight: 1.75 }}>
            Use the contact form — the same private form used for corrections — and start your message with
            “Custom research enquiry” or “Data use enquiry”. Say which organisation you are writing for, the
            question you need answered, the operators, period, or jurisdiction it covers, the format you need
            the result in, how you intend to use it, and whether a deadline applies. A concrete question gets
            a concrete scope check; “send us your data” does not, because the public data files are already
            free to download. Form submissions are not published: they are received privately by HEI, so
            commercial enquiries do not need to be posted in public. Please do not use GitHub Issues for
            data-use or commercial enquiries; Issues is kept for public, technical discussion of the open
            repository and the site itself. There is no separate sales desk and no committed response time,
            and a deadline mentioned in an enquiry is something HEI will confirm or decline in the quote, not
            a promise made in advance.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href={CONTACT_HREF} target="_blank" rel="noreferrer">
              Open contact form
            </a>
            <a className="btn" href="/stats/annual/">
              See annual statistics
            </a>
            <a className="btn" href="/data-use/sample/">
              Read the sample report
            </a>
          </div>
        </div>
      </section>

      <section className="callout">
        HEI remains a public registry first. Custom research is scoped and quoted enquiry by enquiry, and it
        does not move published material behind a paywall. No price or term is final until it is agreed in
        writing for a specific engagement, and a data licence for packaged files has not been confirmed.
      </section>
    </main>
  )
}
