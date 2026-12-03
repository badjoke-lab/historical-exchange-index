import type { Metadata } from 'next'
import { CONTACT_HREF } from '../../../lib/site-constants'

export const metadata: Metadata = {
  title: 'Sample report: detailed breakdowns',
  description:
    'A worked sample of the detailed breakdowns a Historical Exchange Index periodic report adds on top of the free public statistics: by business type, recorded death reason, jurisdiction, regulatory action, and lifespan, with scope and missing data stated.',
  alternates: {
    canonical: '/data-use/sample/',
  },
}

const mutedPara = { marginTop: 0, lineHeight: 1.75 } as const
const tableWrap = { overflowX: 'auto' } as const

export default function DataUseSamplePage() {
  return (
    <main className="longform">
      <section className="panel longform-panel">
        <p className="muted">Data use — sample</p>
        <h1 style={{ marginTop: 0, fontSize: '34px' }}>Sample report: detailed breakdowns</h1>
        <p className="muted" style={{ lineHeight: 1.75, maxWidth: '80ch' }}>
          This is a worked sample of what a Historical Exchange Index (HEI) periodic report adds on top of the
          free public statistics. The free <a href="/stats/">statistics</a> and{' '}
          <a href="/stats/annual/">annual statistics</a> pages publish year-by-year totals only; the breakdowns
          below — by business type, recorded death reason, jurisdiction, regulatory action, and lifespan — are
          the deeper cuts a paid periodic report would include. Every figure was computed directly from
          HEI&apos;s public machine-readable data files (generated 2026-11-30; records last reviewed
          2026-11-28), and every section states its population and its missing data. This sample is published
          for demand validation: it is not a sales offer, and no price is mentioned because no product is on
          sale yet. See <a href="/data-use/">Data use for organisations</a> for the formats, the free/paid
          boundary, and how to ask.
        </p>
      </section>

      <section className="panel longform-panel">
        <div className="section" style={{ borderTop: 'none', paddingTop: 0 }}>
          <h2>1. Scope, population, and missing data (read first)</h2>
          <p className="muted" style={mutedPara}>
            Registry population only: 1,075 exchange entities, 1,164 timeline events, and 4,162 evidence
            records. HEI is an evidence-based registry, not a census of every crypto exchange that has ever
            existed. All counts below are counts of recorded registry records.
          </p>
          <p className="muted" style={mutedPara}>
            <strong>Events are not exchanges.</strong> One exchange can produce several events, and one closure
            can produce two shutdown events (announced + effective, sometimes in different years). Where a
            figure counts events, it says so; where it counts distinct entities, it says so.
          </p>
          <div className="fact-grid">
            <div className="fact">
              <div className="k">Missing dates</div>
              <div className="v">
                A launch date is recorded for 464 of 1,075 entities (611 have none), so launch-based cuts cover
                only the dated subset. A death (end) date is recorded for 224 entities. Both dates are recorded
                for only 189 entities — the lifespan analysis in section 6 covers exactly those 189. 12 of
                1,164 events have no recorded event date and are excluded from every year-based cut.
              </div>
            </div>
            <div className="fact">
              <div className="k">Status distribution (all 1,075 entities)</div>
              <div className="v">
                Active 701, dead 190, limited 80, inactive 63, rebranded 25, acquired 15, merged 1.
              </div>
            </div>
            <div className="fact">
              <div className="k">Confidence</div>
              <div className="v">
                Entities — high 625, medium 439, low 11. Events — high 763, medium 386, low 15.
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>2. Breakdown by business type</h2>
          <p className="muted" style={mutedPara}>
            Entity field: <code>type</code>.
          </p>
          <div style={tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Entities</th>
                  <th>Active</th>
                  <th>Dead</th>
                  <th>Limited</th>
                  <th>Inactive</th>
                  <th>Rebranded</th>
                  <th>Acquired</th>
                  <th>Merged</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>cex (centralised)</td>
                  <td>545</td>
                  <td>261</td>
                  <td>170</td>
                  <td>31</td>
                  <td>46</td>
                  <td>21</td>
                  <td>15</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td>dex (decentralised)</td>
                  <td>499</td>
                  <td>416</td>
                  <td>17</td>
                  <td>46</td>
                  <td>16</td>
                  <td>4</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>hybrid</td>
                  <td>31</td>
                  <td>24</td>
                  <td>3</td>
                  <td>3</td>
                  <td>1</td>
                  <td>0</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>Total</td>
                  <td>1,075</td>
                  <td>701</td>
                  <td>190</td>
                  <td>80</td>
                  <td>63</td>
                  <td>25</td>
                  <td>15</td>
                  <td>1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginBottom: 0, lineHeight: 1.75 }}>
            Reading: recorded deaths are overwhelmingly a centralised-exchange phenomenon in this registry —
            170 of 190 dead entities (89%) are CEXs, while 416 of 499 DEXs (83%) are recorded as active. Dated
            launches by type (of the 464 dated entities): CEX 372, DEX 86, hybrid 6 — so type-level launch
            history is mostly a CEX history; DEX launch dates are recorded far less often.
          </p>
        </div>

        <div className="section">
          <h2>3. Breakdown by recorded death reason</h2>
          <p className="muted" style={mutedPara}>
            Entity field: <code>death_reason</code>. Population: the 190 entities with status <code>dead</code>.
            A specific reason is recorded for 143 of them; 47 are recorded as <code>unknown</code>. HEI does not
            force a reason where evidence is insufficient.
          </p>
          <div style={tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Death reason (dead entities)</th>
                  <th>All types</th>
                  <th>of which CEX</th>
                  <th>of which DEX</th>
                  <th>of which hybrid</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>voluntary_shutdown</td>
                  <td>63</td>
                  <td>51</td>
                  <td>10</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>unknown</td>
                  <td>47</td>
                  <td>45</td>
                  <td>2</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>regulation</td>
                  <td>35</td>
                  <td>33</td>
                  <td>2</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>insolvency</td>
                  <td>16</td>
                  <td>16</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>hack</td>
                  <td>16</td>
                  <td>13</td>
                  <td>2</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td>scam_rug</td>
                  <td>11</td>
                  <td>11</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>rebrand</td>
                  <td>1</td>
                  <td>1</td>
                  <td>0</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>chain_failure</td>
                  <td>1</td>
                  <td>0</td>
                  <td>1</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td>Total dead</td>
                  <td>190</td>
                  <td>170</td>
                  <td>17</td>
                  <td>3</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginBottom: 0, lineHeight: 1.75 }}>
            Note on definitions: <code>death_reason</code> is an entity-level summary classification, distinct
            from event types. An entity can have hack or regulatory events in its timeline without that being
            its recorded death reason, and vice versa. Across all 1,075 entities (any status),{' '}
            <code>death_reason</code> is set for 239 entities and empty for 836 — it is only meaningful for
            entities that have ended, been acquired, or rebranded.
          </p>
        </div>

        <div className="section">
          <h2>4. Breakdown by jurisdiction — with a hard caveat</h2>
          <p className="muted" style={mutedPara}>
            <strong>Caveat first:</strong> the entity field <code>country_or_origin</code> is a free-text origin
            field, not a clean jurisdiction code. Across 1,075 entities it holds 386 distinct values, including
            non-geographic values: <code>Global</code> (55 entities), <code>Unknown</code> (13), and
            chain/ecosystem labels such as <code>Solana ecosystem</code> (34) and{' '}
            <code>Ethereum ecosystem</code> (24), which dominate the DEX records. A full-registry “by
            jurisdiction” table would therefore be misleading, and this sample does not publish one.
          </p>
          <p className="muted" style={mutedPara}>
            What the field does support is a <strong>CEX-only geographic cut</strong>: of 545 CEXs, 492 carry a
            geographic country value, 38 are <code>Global</code>, 13 are <code>Unknown</code>/blank, and 2 carry
            an ecosystem label.
          </p>
          <div style={tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>CEX origin (geographic values only)</th>
                  <th>Entities</th>
                  <th>of which dead</th>
                  <th>of which active</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Singapore</td>
                  <td>33</td>
                  <td>12</td>
                  <td>13</td>
                </tr>
                <tr>
                  <td>United Kingdom</td>
                  <td>29</td>
                  <td>13</td>
                  <td>6</td>
                </tr>
                <tr>
                  <td>Seychelles</td>
                  <td>26</td>
                  <td>7</td>
                  <td>14</td>
                </tr>
                <tr>
                  <td>United States</td>
                  <td>24</td>
                  <td>11</td>
                  <td>6</td>
                </tr>
                <tr>
                  <td>Hong Kong</td>
                  <td>24</td>
                  <td>8</td>
                  <td>12</td>
                </tr>
                <tr>
                  <td>South Korea</td>
                  <td>21</td>
                  <td>8</td>
                  <td>9</td>
                </tr>
                <tr>
                  <td>Japan</td>
                  <td>17</td>
                  <td>4</td>
                  <td>10</td>
                </tr>
                <tr>
                  <td>Canada</td>
                  <td>16</td>
                  <td>8</td>
                  <td>6</td>
                </tr>
                <tr>
                  <td>Australia</td>
                  <td>15</td>
                  <td>3</td>
                  <td>9</td>
                </tr>
                <tr>
                  <td>India</td>
                  <td>15</td>
                  <td>4</td>
                  <td>10</td>
                </tr>
                <tr>
                  <td>United Arab Emirates</td>
                  <td>13</td>
                  <td>1</td>
                  <td>10</td>
                </tr>
                <tr>
                  <td>Brazil</td>
                  <td>12</td>
                  <td>3</td>
                  <td>7</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginBottom: 0, lineHeight: 1.75 }}>
            Remaining statuses — limited, inactive, rebranded, acquired — make up the difference between the
            entity total and dead + active. Compound values such as <code>Hong Kong / global</code> exist in the
            raw field and are counted under their full string, not split; the table above lists single-country
            values only.
          </p>
        </div>

        <div className="section">
          <h2>5. Regulatory actions</h2>
          <p className="muted" style={mutedPara}>
            Event field: <code>event_type = regulatory_action</code>. There are 117 regulatory-action{' '}
            <strong>events</strong>, covering <strong>90 distinct entities</strong> — again, events are not
            entities: some exchanges were acted against more than once. By entity type: CEX 113 events, DEX 3,
            hybrid 1. Regulatory action in this registry is almost entirely a CEX record.
          </p>
          <p className="muted" style={mutedPara}>
            By year of event date (all 117 regulatory-action events carry a recorded date): 2012: 1, 2013: 1,
            2015: 1, 2016: 1, 2017: 2, 2018: 10, 2019: 5, 2020: 4, 2021: 8, 2022: 6, 2023: 9, 2024: 18, 2025: 19,
            2026: 32. The centre of gravity has shifted to the most recent years: 69 of the 117 events (about
            59%) fall in 2024–2026.
          </p>
          <p className="muted" style={mutedPara}>
            By entity origin (geographic values only, top): Seychelles 11 events, United Kingdom 7, Iran 6, Hong
            Kong 5, Canada 5, Australia 5, Turkey 4, Estonia 4, United States 3, South Korea 3. Origin is where
            the entity is recorded as from, <strong>not</strong> necessarily the jurisdiction of the authority
            that acted — HEI does not record the acting authority as a structured field (see section 7).
          </p>
          <p className="muted" style={{ marginBottom: 0, lineHeight: 1.75 }}>
            Related event types for context (events / distinct entities): shutdown announced + shutdown
            effective combined — 277 events / 194 distinct entities (72 entities have both an announcement and
            an effective event recorded); hack — 58 / 49; exploit — 18 / 18; insolvency declared — 9 / 8;
            bankruptcy filed — 9 / 8.
          </p>
        </div>

        <div className="section">
          <h2>6. Lifespan analysis</h2>
          <p className="muted" style={mutedPara}>
            Population: the 189 entities (of 1,075) for which both <code>launch_date</code> and{' '}
            <code>death_date</code> are recorded. This includes entities whose end was an acquisition or
            rebrand, not only <code>dead</code> entities, because <code>death_date</code> is the registry&apos;s
            recorded end date. Results describe this dated subset only and must not be generalised to all 1,075
            entities.
          </p>
          <div className="fact-grid">
            <div className="fact">
              <div className="k">Lifespan (launch → recorded end)</div>
              <div className="v">Minimum 0.16 years, median 3.59 years, mean 3.98 years, maximum 13.01 years.</div>
            </div>
            <div className="fact">
              <div className="k">Distribution</div>
              <div className="v">
                Under 1 year — 19; 1 to under 3 years — 59; 3 to under 5 years — 52; 5 to under 10 years — 54;
                10 years or more — 5.
              </div>
            </div>
            <div className="fact">
              <div className="k">By type</div>
              <div className="v">
                CEX — n=169, median 3.64 years; DEX — n=19, median 2.25 years; hybrid — n=1 (not a usable group
                figure).
              </div>
            </div>
            <div className="fact">
              <div className="k">Median lifespan by recorded death reason (dated subset)</div>
              <div className="v">
                Insolvency — 5.51 years (n=15); voluntary shutdown — 4.52 (n=55); acquisition — 4.07 (n=13);
                unknown — 3.62 (n=29); regulation — 3.50 (n=30); rebrand — 2.50 (n=21); hack — 2.28 (n=14);
                scam/rug — 2.26 (n=10). Groups with n=1 (chain failure, merger) are excluded from
                interpretation.
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>7. Breakdowns this data cannot support (and why)</h2>
          <div className="fact-grid">
            <div className="fact">
              <div className="k">By acting regulator / authority</div>
              <div className="v">
                Events do not carry a structured “authority” field. The acting body appears, when known, inside
                free-text descriptions and linked evidence only. A reliable by-authority table would require a
                new structured field and a re-review of the 117 regulatory-action events.
              </div>
            </div>
            <div className="fact">
              <div className="k">By licence / registration status</div>
              <div className="v">
                No field records whether an entity was licensed in a given jurisdiction at a given time. Not
                computable.
              </div>
            </div>
            <div className="fact">
              <div className="k">By users affected, funds lost, or trading volume</div>
              <div className="v">
                HEI records no such quantitative fields. Any “damage total” would have to come from outside
                sources and is not part of this registry.
              </div>
            </div>
            <div className="fact">
              <div className="k">Full-registry by-jurisdiction tables</div>
              <div className="v">
                Blocked by the free-text origin field described in section 4 (386 distinct values, including
                ecosystem labels and compound values). Only the CEX geographic cut in section 4 is published.
              </div>
            </div>
            <div className="fact">
              <div className="k">DEX death-reason analysis</div>
              <div className="v">
                Only 17 dead DEXs are recorded, and launch dates exist for only 86 of 499 DEXs; group-level DEX
                mortality statistics would rest on too few dated records.
              </div>
            </div>
            <div className="fact">
              <div className="k">Precise closure counts per year as “exchanges closed”</div>
              <div className="v">
                Shutdown figures are event counts (277 shutdown events over 194 distinct entities). Any per-year
                “exchanges closed” figure would need an entity-level deduplication rule (announced vs effective
                year), which a paid report would state explicitly before publishing such a table.
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>8. Evidence base behind the cuts</h2>
          <p className="muted" style={mutedPara}>
            4,162 evidence records; every one of the 1,075 entities has at least one linked evidence record.
            2,079 evidence records are linked to a specific event; 2,083 are linked at entity level.
          </p>
          <p className="muted" style={mutedPara}>
            Source types: official statement 1,628; database reference 1,102; news article 704; official blog
            241; archive capture 179; regulatory notice 176; community reference 67; official social 47; court
            document 12; other 6.
          </p>
          <p className="muted" style={{ marginBottom: 0, lineHeight: 1.75 }}>
            Reliability: high 2,173; medium 1,937; low 52.
          </p>
        </div>

        <div className="section">
          <h2>9. Limitations</h2>
          <p className="muted" style={mutedPara}>
            No real-time monitoring: HEI is a historical registry, not a KYT/AML or live-risk feed. Coverage
            follows evidence availability and review order; absence from the registry is not proof an exchange
            never existed. Records can be incomplete, approximate, or revised as stronger sources become
            available. Figures in this sample match the source files generated 2026-11-30 and will drift as the
            registry is updated.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href={CONTACT_HREF} target="_blank" rel="noreferrer">
              Open contact form
            </a>
            <a className="btn" href="/data-use/">
              Back to data use for organisations
            </a>
            <a className="btn" href="/stats/annual/">
              See annual statistics
            </a>
          </div>
        </div>
      </section>

      <section className="callout">
        HEI remains a public registry first. This sample shows the depth of breakdown a periodic report would
        add; it does not start sales, and everything already published stays free.
      </section>
    </main>
  )
}
