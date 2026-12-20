import type { Metadata } from 'next'
import { loadEntities } from '../../lib/data/load-entities'
import { loadEvents } from '../../lib/data/load-events'
import { loadEvidence } from '../../lib/data/load-evidence'
import { CONTACT_HREF } from '../../lib/site-constants'

export const metadata: Metadata = {
  title: 'Data use for organisations',
  description:
    'How organisations can use Historical Exchange Index data: periodic reports, custom research, and documented CSV/JSON data files. Free public registry stays free; API access is on hold pending demand.',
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
          {formatCount(evidence.length)} evidence records. This page explains what organisations can
          use, what stays free, what a paid engagement would add, and how to ask. It is an information page, not a
          sales offer: no product is on sale yet, and any price range mentioned in HEI planning material is a
          hypothesis for discussion, not a final sales price.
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
          <h2>What is free, and what a paid engagement adds</h2>
          <p className="muted" style={{ marginTop: 0, lineHeight: 1.75 }}>
            Free, and staying free: the registry website, exchange record pages, the statistics and annual
            statistics pages, the methodology page, and the public machine-readable data files. Material already
            published is not moved behind a paywall.
          </p>
          <p className="muted" style={{ margin: 0, lineHeight: 1.75 }}>
            A paid engagement would only add work and packaging on top of that public base: normalised bulk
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
            Use the contact form — the same private form used for corrections — and start your message
            with “Data use enquiry”, followed by your organisation, the format you are interested in (report,
            custom research, or data files), the period or jurisdiction you need, and how you would use the
            data. Form submissions are not published: they are received privately by HEI, so commercial
            enquiries do not need to be posted in public. Please do not use GitHub Issues for data-use or
            commercial enquiries; Issues is kept for public, technical discussion of the open repository and
            the site itself. There is no separate sales desk and no committed response time yet.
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
        HEI remains a public registry first. This page describes preparation for possible organisational use; it
        does not start sales, and no price is final until demand, terms, and a data licence for packaged files
        have been confirmed.
      </section>
    </main>
  )
}
