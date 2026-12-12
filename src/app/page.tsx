import type { Metadata } from 'next'
import Link from 'next/link'
import HomeHubClient from '../components/home/home-hub-client'
import { buildRegistryView } from '../lib/data/build-registry-view'
import {
  buildLocalizedPageMetadata,
  getPagePresentation,
} from '../lib/i18n/page-presentations'
import { SITE_NAME, SITE_URL } from '../lib/site-constants'

// Keep the home surface bound to the latest reviewed registry build.
export function generateMetadata(): Metadata {
  const { summary } = buildRegistryView()
  const presentation = getPagePresentation('en', 'home')
  return buildLocalizedPageMetadata({
    locale: 'en',
    page: 'home',
    pathname: '/',
    titleOverride: SITE_NAME,
    descriptionOverride: `${presentation.description} Current reviewed registry: ${summary.total} entities, ${summary.deadSide} dead-side and ${summary.activeSide} active-side.`,
  })
}

// Landmark records linked directly from the homepage so readers and
// crawlers reach major exchange records in one click. Slugs are
// resolved against the registry at build time; any slug that is not
// present is skipped rather than linked blindly.
const LANDMARK_FAILURE_SLUGS = [
  'mt-gox',
  'ftx',
  'cryptopia',
  'quadrigacx',
  'btc-e',
]

const LONG_RUNNING_ACTIVE_SLUGS = [
  'binance',
  'coinbase-exchange',
  'kraken',
  'bitfinex',
  'bitstamp',
  'bitflyer',
  'coincheck',
  'okx',
  'kucoin',
  'bybit',
]

export default function HomePage() {
  const { entities, summary } = buildRegistryView()
  const archiveCoverage = entities.length > 0
    ? Math.round((entities.filter((item) => item.archived_url).length / entities.length) * 100)
    : 0
  const reviewedDates = entities.map((entity) => entity.last_verified_at).filter(Boolean).sort()
  const lastReviewedAt = reviewedDates.at(-1) ?? null
  const datasetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${SITE_URL}/#dataset`,
    name: SITE_NAME,
    description: `Historical registry of ${summary.total} crypto exchanges, including ${summary.deadSide} dead-side and ${summary.activeSide} active-side records.`,
    url: SITE_URL,
    dateModified: lastReviewedAt,
    isAccessibleForFree: true,
    distribution: [
      { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE_URL}/data/entities.json` },
      { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE_URL}/data/events.json` },
      { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE_URL}/data/evidence.json` },
    ],
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Total records', value: summary.total },
      { '@type': 'PropertyValue', name: 'Dead-side', value: summary.deadSide },
      { '@type': 'PropertyValue', name: 'Active-side', value: summary.activeSide },
    ],
  }

  const entityBySlug = new Map(entities.map((entity) => [entity.slug, entity]))
  const resolveSlugs = (slugs: string[]) =>
    slugs.flatMap((slug) => {
      const entity = entityBySlug.get(slug)
      return entity ? [entity] : []
    })
  const landmarkFailures = resolveSlugs(LANDMARK_FAILURE_SLUGS)
  const longRunningActive = resolveSlugs(LONG_RUNNING_ACTIVE_SLUGS)

  const yearsLabel = (entity: (typeof entities)[number]) => {
    const start = entity.launch_date ? entity.launch_date.slice(0, 4) : null
    const end = entity.death_date ? entity.death_date.slice(0, 4) : null
    if (start && end) return `${start}–${end}`
    if (start) return `since ${start}`
    if (end) return `until ${end}`
    return null
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />
      <HomeHubClient
        entities={entities}
        summary={summary}
        archiveCoverage={archiveCoverage}
      />
      <section className="panel longform-panel" aria-labelledby="about-registry">
        <h2 id="about-registry">What the Historical Exchange Index records</h2>
        <p>
          The Historical Exchange Index is a reviewed registry of {summary.total} cryptocurrency
          exchanges — {summary.cex} centralized, {summary.dex} decentralized, and {summary.hybrid}{' '}
          hybrid — tracked from launch to their current state. {summary.deadSide} records are
          dead-side (dead, merged, acquired, or rebranded) and {summary.activeSide} are active-side
          (active, limited, or inactive). Unlike a directory of currently operating venues, the
          registry keeps closed exchanges as first-class records: each entry preserves the
          exchange&apos;s operating years, country or origin, official domain history, archived
          URLs, timeline events, and the evidence behind every status change, so a shutdown,
          hack, bankruptcy, or rebrand remains citable after the original website disappears.
        </p>
        <p>
          Every record page follows the same structure. The header states the current status and
          the date it was last verified. The timeline lists dated lifecycle events — launches,
          security incidents, withdrawal suspensions, regulatory actions, shutdown announcements,
          and successors — and each event links to its sources. Where an exchange was acquired,
          merged, or rebranded, the record points to the related successor record instead of
          silently redirecting, because the historical entity and its successor are different
          subjects. Status labels are deliberately narrow: &quot;dead&quot; means the exchange
          itself ceased operating, &quot;inactive&quot; means it still exists but no longer
          functions as a trading venue, and &quot;limited&quot; covers venues operating with
          material restrictions. The <Link href="/methodology/">methodology</Link> explains how
          statuses are assigned and reviewed, and the <Link href="/stats/">statistics</Link>{' '}
          summarize closures by year, reason, and exchange type.
        </p>
        <h3>Landmark exchange failures</h3>
        <p>
          Some closures reshaped the market and still drive how custody, proof of reserves, and
          bankruptcy claims are discussed. These records document what happened, when withdrawals
          stopped, and what evidence supports the recorded outcome:
        </p>
        <ul>
          {landmarkFailures.map((entity) => (
            <li key={entity.slug}>
              <Link href={`/exchange/${entity.slug}/`}>{entity.canonical_name}</Link>
              {' — '}
              {entity.status}
              {yearsLabel(entity) ? `, ${yearsLabel(entity)}` : ''}
              {entity.country_or_origin ? `, ${entity.country_or_origin}` : ''}
            </li>
          ))}
        </ul>
        <h3>Long-running active exchanges</h3>
        <p>
          The active-side records are reviewed on the same evidence basis, including incidents
          and restrictions that did not end the business. Major long-running venues include:
        </p>
        <ul>
          {longRunningActive.map((entity) => (
            <li key={entity.slug}>
              <Link href={`/exchange/${entity.slug}/`}>{entity.canonical_name}</Link>
              {' — '}
              {entity.status}
              {yearsLabel(entity) ? `, ${yearsLabel(entity)}` : ''}
              {entity.country_or_origin ? `, ${entity.country_or_origin}` : ''}
            </li>
          ))}
        </ul>
        <p>
          Browse the full <Link href="/dead/">dead-side registry</Link> or{' '}
          <Link href="/active/">active-side registry</Link>, explore records by status, type, and
          era in the <Link href="/explore/">explorer</Link>, or read the{' '}
          <Link href="/incidents/">incident index</Link> for hacks, freezes, and other events
          across exchanges. Corrections with primary sources are welcome through the repository
          linked in the footer; unknown fields stay marked unknown rather than being filled by
          inference.
        </p>
      </section>
    </>
  )
}
