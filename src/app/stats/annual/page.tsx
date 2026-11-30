import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { buildAnnualStatsView, type AnnualStatsRow } from '../../../lib/stats/build-annual-stats'
import { formatDate } from '../../../lib/utils/format-date'
import styles from '../stats.module.css'

export const metadata: Metadata = {
  title: 'Annual statistics',
  description:
    'Year-by-year launches, shutdown events, and service-restriction events aggregated from the Historical Exchange Index registry.',
  alternates: {
    canonical: '/stats/annual/',
  },
}

function histogramBarStyle(height: number, color: string): CSSProperties {
  return {
    height: `${height}%`,
    backgroundColor: color,
  }
}

function YearHistogram({
  rows,
  pick,
  color,
  emptyLabel,
}: {
  rows: AnnualStatsRow[]
  pick: (row: AnnualStatsRow) => number
  color: string
  emptyLabel: string
}) {
  const maxCount = rows.reduce((max, row) => Math.max(max, pick(row)), 0)

  if (rows.length === 0 || maxCount === 0) {
    return <p className={styles.note}>{emptyLabel}</p>
  }

  return (
    <div className={styles.histogram}>
      {rows.map((row) => {
        const count = pick(row)
        const height = Math.max(Math.round((count / maxCount) * 100), count > 0 ? 10 : 0)
        return (
          <div className={styles.histogramItem} key={row.year}>
            <div className={styles.histogramCount}>{count}</div>
            <div className={styles.histogramBarWrap}>
              <div className={styles.histogramBar} style={histogramBarStyle(height, color)} />
            </div>
            <div className={styles.histogramLabel}>{row.year}</div>
          </div>
        )
      })}
    </div>
  )
}

export default function AnnualStatsPage() {
  const annual = buildAnnualStatsView()
  const { totals, coverage, rows } = annual

  const rowFor = (year: number): AnnualStatsRow | undefined => rows.find((row) => row.year === year)
  const sumRange = (from: number, to: number, pick: (row: AnnualStatsRow) => number): number =>
    rows.filter((row) => row.year >= from && row.year <= to).reduce((sum, row) => sum + pick(row), 0)
  const peakLaunch = rows.reduce<AnnualStatsRow | null>(
    (best, row) => (best === null || row.launches > best.launches ? row : best),
    null,
  )

  return (
    <main className={styles.page}>
      <section className={`panel ${styles.headerPanel}`}>
        <div className={styles.headerTop}>
          <div className={styles.headerCopy}>
            <p className={styles.kicker}>Stats · Annual</p>
            <h2 className={styles.title}>Annual statistics: launches, shutdowns, and restrictions by year</h2>
            <p className={styles.description}>
              Year-by-year counts aggregated at build time from the canonical HEI registry: how many
              recorded exchanges launched, how many shutdown events were recorded, and how many
              service-restriction events were recorded in each year.
            </p>
          </div>

          <div className={styles.headerActions}>
            <Link className="btn" href="/stats">Back to Stats</Link>
            <Link className="btn" href="/methodology">Methodology</Link>
          </div>
        </div>

        <div className={styles.headerMeta}>
          <span>Snapshot generated {formatDate(annual.generated_at)}</span>
          <span>Registry population only</span>
          <span>Counts are events and dated records, not market totals</span>
        </div>
      </section>

      <section className={`panel ${styles.scopePanel}`} aria-label="Scope and definitions">
        <div className={styles.panelHead}>
          <h3>Scope &amp; how to read these numbers</h3>
          <p>
            Every figure on this page is computed from the reviewed records in the HEI canonical
            registry only: {totals.total_entities} exchange entities and {totals.total_events}{' '}
            timeline events, as of the snapshot generated {formatDate(annual.generated_at)}. The
            registry is an evidence-based historical record assembled by this project; it is not a
            census of every crypto exchange that has ever existed, and these annual counts are not
            market-wide statistics. Years with heavy recording activity partly reflect where the
            registry&apos;s evidence coverage is deepest.
          </p>
          <p>
            Missing data is shown rather than hidden. A launch year is recorded for{' '}
            {coverage.launch_date_known} of {totals.total_entities} entities, so{' '}
            {coverage.launch_date_unknown} entities are excluded from the launch counts. A death
            date is recorded for {coverage.death_date_known} entities.{' '}
            {coverage.event_date_unknown} of {totals.total_events} events have no recorded event
            date and are excluded from every year below.
          </p>
          <p>
            Definitions. <strong>Launches</strong> count entities whose recorded launch date falls
            in the year. <strong>Shutdown events</strong> count recorded timeline events of type
            shutdown announced or shutdown effective; one closure can produce two events (an
            announcement and a later effective date, sometimes in different years), so this counts
            events, not distinct exchanges. <strong>Service-restriction events</strong> count
            recorded timeline events of type regulatory action, withdrawal suspended, deposit
            suspended, or trading halted; regulatory actions are also listed separately as a subset.
          </p>
        </div>
      </section>

      <section className={styles.grid}>
        <section className={`panel ${styles.sectionPanel}`}>
          <div className={styles.panelHead}>
            <h3>Launches by year</h3>
            <p>
              Entities with a recorded launch date in each year ({coverage.launch_date_known} of{' '}
              {totals.total_entities} entities are dated).
            </p>
          </div>
          <YearHistogram
            rows={rows}
            pick={(row) => row.launches}
            color="rgba(184, 135, 70, 0.78)"
            emptyLabel="No dated launches yet"
          />
        </section>

        <section className={`panel ${styles.sectionPanel}`}>
          <div className={styles.panelHead}>
            <h3>Shutdown events by year</h3>
            <p>
              Recorded shutdown announced and shutdown effective events in each year. Events, not
              distinct exchanges: a single closure can appear twice.
            </p>
          </div>
          <YearHistogram
            rows={rows}
            pick={(row) => row.shutdown_events}
            color="var(--dead)"
            emptyLabel="No shutdown events yet"
          />
        </section>
      </section>

      <section className={`panel ${styles.sectionPanel}`}>
        <div className={styles.panelHead}>
          <h3>Year-by-year table</h3>
          <p>
            All counts are recomputed from the canonical registry on every build. Years are listed
            when at least one dated launch or dated event falls in them.
          </p>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Year</th>
                <th>Launches (dated entities)</th>
                <th>Shutdown events</th>
                <th>Service-restriction events</th>
                <th>of which regulatory actions</th>
                <th>All recorded events</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{row.launches}</td>
                  <td>{row.shutdown_events}</td>
                  <td>{row.restriction_events}</td>
                  <td>{row.regulatory_events}</td>
                  <td>{row.total_events}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`panel ${styles.sectionPanel}`}>
        <div className={styles.panelHead}>
          <h3>Reading the years</h3>
          <p>
            Short notes on the years that move the most, based only on events recorded in this
            registry. Counts below are the same registry counts shown in the table.
          </p>
        </div>

        <div className={styles.subsection}>
          <h4>2013–2014: the first launch wave meets the first collapse</h4>
          <p>
            Dated launches rise to {rowFor(2013)?.launches ?? 0} in 2013 and{' '}
            {rowFor(2014)?.launches ?? 0} in 2014. The same period records the registry&apos;s
            defining early failure: in 2014 Mt. Gox filed for civil rehabilitation in Tokyo and
            bankruptcy proceedings commenced, while smaller venues such as MintPal ceased
            operations.
          </p>
        </div>

        <div className={styles.subsection}>
          <h4>2017–2018: peak launches, first enforcement wave</h4>
          <p>
            Dated launches climb to {rowFor(2017)?.launches ?? 0} in 2017 and peak at{' '}
            {peakLaunch ? `${peakLaunch.launches} in ${peakLaunch.year}` : 'their highest recorded level'}.
            Restriction events follow the same curve: {rowFor(2017)?.restriction_events ?? 0}{' '}
            recorded in 2017 and {rowFor(2018)?.restriction_events ?? 0} in 2018, including the
            U.S. enforcement action against BTC-e, China-market trading shutdowns such as Yunbi in
            2017, and {rowFor(2018)?.regulatory_events ?? 0} regulatory actions in 2018 alone.
          </p>
        </div>

        <div className={styles.subsection}>
          <h4>2019–2021: the long shutdown tail</h4>
          <p>
            Shutdown events become the dominant flow: {sumRange(2019, 2021, (row) => row.shutdown_events)}{' '}
            recorded across 2019–2021 ({rowFor(2019)?.shutdown_events ?? 0} in 2019,{' '}
            {rowFor(2020)?.shutdown_events ?? 0} in 2020, {rowFor(2021)?.shutdown_events ?? 0} in
            2021), as the long tail of smaller exchanges from the earlier launch waves ended,
            merged, or went dark.
          </p>
        </div>

        <div className={styles.subsection}>
          <h4>2022: contagion year</h4>
          <p>
            The registry records {rowFor(2022)?.total_events ?? 0} events for 2022, including the
            FTX insolvency declaration and Chapter 11 filing, and withdrawal suspensions at venues
            such as AEX and Hoo Exchange. Shutdown events number{' '}
            {rowFor(2022)?.shutdown_events ?? 0} and restriction events{' '}
            {rowFor(2022)?.restriction_events ?? 0} for the year.
          </p>
        </div>

        <div className={styles.subsection}>
          <h4>2023 onward: restrictions turn regulatory</h4>
          <p>
            From 2023, regulatory actions become the largest single component of restriction
            events: {rowFor(2023)?.regulatory_events ?? 0} recorded in 2023,{' '}
            {rowFor(2024)?.regulatory_events ?? 0} in 2024, and{' '}
            {rowFor(2025)?.regulatory_events ?? 0} in 2025, out of{' '}
            {sumRange(2023, 2025, (row) => row.restriction_events)} restriction events across the
            three years. Shutdown events stay elevated over the same period (
            {sumRange(2023, 2025, (row) => row.shutdown_events)} recorded), including the wind-downs
            of Bittrex Global, Hotbit, and LocalBitcoins in 2023.
          </p>
        </div>

        <p className={styles.note}>
          These notes describe the recorded registry only. A quiet year in this table can mean a
          quiet year in the market, thinner evidence coverage, or both; see{' '}
          <Link href="/methodology">Methodology</Link> for how records are reviewed, and{' '}
          <Link href="/stats">Stats</Link> for the full registry snapshot.
        </p>
      </section>
    </main>
  )
}
