import Link from 'next/link'
import type { Metadata } from 'next'
import { loadEntities } from '../../../lib/data/load-entities'
import { EntityLinks, entityYears } from '../../../components/stats/stats-record-list'
import type { EntityRecord } from '../../../lib/types/entity'
import styles from '../stats.module.css'

export const metadata: Metadata = {
  title: 'Countries & origins',
  description:
    'Every Historical Exchange Index exchange record grouped by its recorded country or origin, including global and chain-ecosystem origins.',
  alternates: {
    canonical: '/stats/origins/',
  },
}

function anchorFor(origin: string): string {
  return `origin-${origin.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
}

export default function OriginsStatsPage() {
  const entities = loadEntities()
  const byOrigin = new Map<string, EntityRecord[]>()
  for (const entity of entities) {
    const origin = entity.country_or_origin?.trim() || 'Not recorded'
    const group = byOrigin.get(origin) ?? []
    group.push(entity)
    byOrigin.set(origin, group)
  }
  // Largest groups first, then alphabetical. The order is a reading aid,
  // not a ranking of markets.
  const groups = [...byOrigin.entries()].sort(
    (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]),
  )
  const ecosystemEntities = entities.filter((entity) =>
    (entity.country_or_origin ?? '').toLowerCase().includes('ecosystem'),
  ).length
  const unknownEntities = entities.filter(
    (entity) => (entity.country_or_origin ?? '').trim().toLowerCase() === 'unknown',
  ).length
  const singletonGroups = groups.filter(([, group]) => group.length === 1).length
  const lastVerified = entities
    .map((entity) => entity.last_verified_at)
    .filter(Boolean)
    .sort()
    .at(-1)

  return (
    <main className={styles.page}>
      <section className={`panel ${styles.headerPanel}`}>
        <div className={styles.headerTop}>
          <div className={styles.headerCopy}>
            <p className={styles.kicker}>Stats · Countries &amp; origins</p>
            <h2 className={styles.title}>
              Crypto exchanges by recorded country or origin
            </h2>
            <p className={styles.description}>
              All {entities.length} reviewed exchange records in the registry, grouped by the
              country or origin recorded for each one and linked to its dossier.
            </p>
          </div>
          <div className={styles.headerActions}>
            <Link className="btn" href="/stats">Back to Stats</Link>
            <Link className="btn" href="/stats/annual">Annual statistics</Link>
            <Link className="btn" href="/methodology">Methodology</Link>
          </div>
        </div>
        <div className={styles.headerMeta}>
          <span>{groups.length} recorded origin values</span>
          <span>Registry population only</span>
          {lastVerified ? <span>Latest record verification {lastVerified}</span> : null}
        </div>
      </section>

      <section className={`panel ${styles.scopePanel}`} aria-label="Scope and how to read this page">
        <div className={styles.panelHead}>
          <h3>Scope &amp; how to read these groups</h3>
          <p>
            The population is the reviewed HEI registry only: {entities.length} exchange entities,
            recomputed from the canonical records on every build. The registry is an
            evidence-based historical record assembled by this project, not a census of every
            crypto exchange that has ever existed, so a country&apos;s group size is not the size
            of its exchange market and says as much about where this registry&apos;s evidence
            coverage is deepest as about the country. Active, limited, inactive, and dead-side
            venues are listed together, with each record&apos;s status shown beside its name.
          </p>
          <p>
            The origin field is shown exactly as recorded, which is why this page has{' '}
            {groups.length} groups rather than a tidy country list. A centralized venue usually
            carries a country, while {ecosystemEntities} records, mostly decentralized venues,
            carry a chain ecosystem instead because no single jurisdiction describes them, and
            others read Global or combine places, such as a founding city with a later
            incorporation. Compound values are not split or normalized here, so a venue recorded
            under a combined value does not also appear under each part of it, and the charts on{' '}
            <Link href="/stats">Stats</Link> bucket the ecosystem and global values together where
            this page keeps them apart.
          </p>
          <p>
            The gaps are part of the record. {unknownEntities} entities have an explicitly unknown
            origin after review, {singletonGroups} of the {groups.length} values describe a single
            record, and dates are incomplete, so the launch and end years beside a name are absent
            where the record has none. Origin also is not a legal finding: it records where a
            venue was based or came from according to the evidence on its dossier, not where it
            was licensed, and several venues moved during their lives. See{' '}
            <Link href="/methodology">Methodology</Link> for definitions and evidence rules.
          </p>
        </div>
      </section>

      <section className="panel longform-panel" aria-labelledby="origin-records">
        <h2 id="origin-records">All {entities.length} exchange records by recorded origin</h2>
        <p>
          Groups run from the largest to the smallest, alphabetically within the same size, and
          names are alphabetical inside each group. The order is a reading aid rather than a
          ranking.
        </p>
        {groups.map(([origin, group]) => (
          <div key={origin}>
            <h3 id={anchorFor(origin)}>
              {origin} ({group.length})
            </h3>
            <EntityLinks entities={group} detail={entityYears} />
          </div>
        ))}
      </section>
    </main>
  )
}
