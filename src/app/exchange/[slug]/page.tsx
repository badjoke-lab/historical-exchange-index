import Link from 'next/link'
import type { Metadata } from 'next'
import { buildDetailView } from '../../../lib/data/build-detail-view'
import { loadEntities } from '../../../lib/data/load-entities'
import { formatDate } from '../../../lib/utils/format-date'
import { formatYears } from '../../../lib/utils/format-years'
import { STATUS_LABELS } from '../../../lib/utils/status-meta'
import { DEATH_REASON_LABELS } from '../../../lib/utils/death-reason-meta'
import { URL_STATUS_LABELS } from '../../../lib/utils/url-meta'
import { CONTACT_HREF, ISSUES_HREF, SITE_NAME, SITE_URL } from '../../../lib/site-constants'

type DetailPageProps = {
  params: Promise<{
    slug: string
  }>
}

const DEAD_SIDE = new Set(['dead', 'merged', 'acquired', 'rebranded'])
const ACTIVE_SIDE = new Set(['active', 'limited', 'inactive'])
const SOCIAL_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}

function chipClass(status: string) {
  return `chip ${status}`
}

function sortDeadSide(a: ReturnType<typeof loadEntities>[number], b: ReturnType<typeof loadEntities>[number]) {
  const aDate = a.death_date ?? ''
  const bDate = b.death_date ?? ''
  if (aDate !== bDate) return aDate < bDate ? 1 : -1
  return a.canonical_name.localeCompare(b.canonical_name)
}

function sortActiveSide(a: ReturnType<typeof loadEntities>[number], b: ReturnType<typeof loadEntities>[number]) {
  return a.canonical_name.localeCompare(b.canonical_name)
}

function humanizeFallback(value: string | null | undefined, fallback = 'Unknown') {
  if (!value) return fallback

  return value
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\\b\\w/g, (char) => char.toUpperCase())
}

function getStatusLabel(status: string | null | undefined) {
  return status
    ? STATUS_LABELS[status as keyof typeof STATUS_LABELS] ?? humanizeFallback(status)
    : 'Unknown'
}

function getDeathReasonLabel(reason: string | null | undefined) {
  return reason
    ? DEATH_REASON_LABELS[reason as keyof typeof DEATH_REASON_LABELS] ?? humanizeFallback(reason)
    : 'Unknown'
}

function getUrlStatusLabel(status: string | null | undefined) {
  return status
    ? URL_STATUS_LABELS[status as keyof typeof URL_STATUS_LABELS] ?? humanizeFallback(status)
    : 'Unknown'
}

// Record metadata is built only from fields this record actually holds.
// The previous template promised timeline events and archived URLs on every
// page, including the many records that have neither, printed
// "Death reason: unknown", and left out the years and the summary that make
// one exchange distinguishable from another in a search result. Years are
// deliberately year-only: a large share of launch dates are recorded as
// January 1 placeholders, so an exact date here would invent precision the
// record does not have.
function recordYears(entity: ReturnType<typeof loadEntities>[number]) {
  const launchYear = entity.launch_date ? entity.launch_date.slice(0, 4) : null
  const deathYear = entity.death_date ? entity.death_date.slice(0, 4) : null
  const span =
    launchYear && deathYear ? (launchYear === deathYear ? launchYear : `${launchYear}–${deathYear}`) : null
  return { launchYear, deathYear, span }
}

function buildMetadataTitle(entity: ReturnType<typeof loadEntities>[number]) {
  const statusLabel = getStatusLabel(entity.status).toLowerCase()
  const { launchYear, deathYear, span } = recordYears(entity)
  const years = span ? `, ${span}` : deathYear ? ` in ${deathYear}` : launchYear ? `, launched ${launchYear}` : ''

  return `${entity.canonical_name}: ${statusLabel}${years} — crypto exchange record`
}

function buildMetadataDescription(
  entity: ReturnType<typeof loadEntities>[number],
  eventCount: number,
  evidenceCount: number,
) {
  const statusLabel = getStatusLabel(entity.status).toLowerCase()
  const { launchYear, deathYear, span } = recordYears(entity)
  const parts = span
    ? [span, statusLabel]
    : deathYear
      ? [`${statusLabel} in ${deathYear}`]
      : launchYear
        ? [statusLabel, `launched ${launchYear}`]
        : [statusLabel]

  // Only a dead record carries a death reason worth stating. "Unknown" is the
  // absence of a finding, and rebranded/acquired/merged records would merely
  // repeat their own status.
  if (entity.status === 'dead' && entity.death_reason && entity.death_reason !== 'unknown') {
    parts.push(getDeathReasonLabel(entity.death_reason).toLowerCase())
  }
  if (entity.country_or_origin && !['global', 'unknown'].includes(entity.country_or_origin.toLowerCase())) {
    parts.push(entity.country_or_origin)
  }

  const prefix = `${entity.canonical_name} (${parts.join(', ')}): `
  const counts = [
    eventCount > 0 ? `${eventCount} timeline event${eventCount === 1 ? '' : 's'}` : null,
    `${evidenceCount} evidence link${evidenceCount === 1 ? '' : 's'}`,
  ].filter((value): value is string => value !== null)
  const suffix = ` Record: ${counts.join(' and ')}.`

  // The record's own summary is what differs between pages, so it gets the
  // remaining room. The counts are reserved first, because trimming the
  // assembled string instead would cut them off exactly on the records with
  // the longest summaries.
  const budget = 300 - prefix.length - suffix.length
  let summary = entity.summary.replace(/\s+/g, ' ').trim()
  if (summary.length > budget) {
    const cut = summary.slice(0, budget)
    const sentenceEnds = [...cut.matchAll(/[.!?](?=\s)/g)]
    const lastSentence = sentenceEnds.at(-1)
    summary =
      lastSentence && (lastSentence.index ?? 0) + 1 >= budget * 0.8
        ? cut.slice(0, (lastSentence.index ?? 0) + 1)
        : `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[ ,;:]+$/, '')}…`
  }

  return `${prefix}${summary}${suffix}`
}

export function generateStaticParams() {
  return loadEntities().map((entity) => ({
    slug: entity.slug,
  }))
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const detail = buildDetailView(slug)

  if (!detail) {
    return {
      title: 'Entry not found',
      description: 'No exchange record exists for this slug yet.',
      alternates: {
        canonical: `/exchange/${slug}/`,
      },
    }
  }

  const { entity } = detail
  const description = buildMetadataDescription(entity, detail.events.length, detail.evidence.length)
  const title = buildMetadataTitle(entity)
  const url = `/exchange/${entity.slug}/`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/twitter-image'],
    },
  }
}

export default async function ExchangeDetailPage({ params }: DetailPageProps) {
  const { slug } = await params
  const detail = buildDetailView(slug)

  if (!detail) {
    return (
      <main className="longform">
        <section className="panel longform-panel">
          <div className="detail-header">
            <div>
              <p className="muted" style={{ margin: '0 0 8px', fontSize: '12px' }}>Exchange record</p>
              <h2 style={{ margin: 0, fontSize: '34px', letterSpacing: '-0.04em' }}>Entry not found</h2>
              <p className="muted" style={{ marginTop: '10px', lineHeight: 1.7 }}>
                No record exists for this slug yet.
              </p>
            </div>
          </div>
        </section>
      </main>
    )
  }

  const { entity, events, evidence, relatedEntities, prefersArchive } = detail
  const isDeadSide = DEAD_SIDE.has(entity.status)
  const canonicalUrl = `${SITE_URL}/exchange/${entity.slug}/`
  const pageDescription = buildMetadataDescription(entity, events.length, evidence.length)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': canonicalUrl,
    url: canonicalUrl,
    name: buildMetadataTitle(entity),
    description: pageDescription,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: {
      '@type': 'Organization',
      name: entity.canonical_name,
      alternateName: entity.aliases.length > 0 ? entity.aliases : undefined,
      description: entity.summary,
      // Year-only for the same reason as the visible metadata: many launch
      // dates are January 1 placeholders. A dissolution year is claimed only
      // for dead records, since an acquired or rebranded venue did not
      // necessarily cease to exist on its recorded end date.
      foundingDate: entity.launch_date ? entity.launch_date.slice(0, 4) : undefined,
      dissolutionDate:
        entity.status === 'dead' && entity.death_date ? entity.death_date.slice(0, 4) : undefined,
    },
    dateModified: entity.last_verified_at,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: isDeadSide ? 'Dead Exchanges' : 'Active Exchanges',
          item: `${SITE_URL}${isDeadSide ? '/dead/' : '/active/'}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: entity.canonical_name,
          item: canonicalUrl,
        },
      ],
    },
  }

  const allEntities = loadEntities()
  const sideEntities = allEntities
    .filter((item) => (isDeadSide ? DEAD_SIDE.has(item.status) : ACTIVE_SIDE.has(item.status)))
    .sort(isDeadSide ? sortDeadSide : sortActiveSide)

  // Recorded lineage only: the predecessor and successor this record names,
  // plus earlier records whose successor pointer leads here. A venue that
  // absorbed several services cannot name them all in one predecessor field,
  // so the reverse pointers are what make those links visible from this page.
  const predecessor = entity.predecessor_id
    ? allEntities.find((item) => item.id === entity.predecessor_id) ?? null
    : null
  const successor = entity.successor_id
    ? allEntities.find((item) => item.id === entity.successor_id) ?? null
    : null
  const earlierRecords = allEntities
    .filter((item) => item.successor_id === entity.id && item.id !== predecessor?.id)
    .sort((a, b) => a.canonical_name.localeCompare(b.canonical_name))
  const hasLineage = Boolean(predecessor || successor || earlierRecords.length > 0)

  const currentIndex = sideEntities.findIndex((item) => item.slug === entity.slug)
  const prevEntity = currentIndex > 0 ? sideEntities[currentIndex - 1] : null
  const nextEntity = currentIndex >= 0 && currentIndex < sideEntities.length - 1 ? sideEntities[currentIndex + 1] : null

  const originalUrlClickable =
    entity.official_url_status === 'live_verified' ||
    entity.official_url_status === 'live_unverified'

  const shouldRenderOriginalAsPlainText =
    !originalUrlClickable ||
    entity.official_url_status === 'repurposed' ||
    entity.official_url_status === 'dead_domain' ||
    entity.official_url_status === 'unsafe'

  return (
    <main className="longform">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="panel longform-panel">
        <div style={{ display: 'grid', gap: '18px' }}>
          <div className="muted" style={{ fontSize: '12px' }}>
            <Link className="subtle-link" href="/">Home</Link>
            <span> / </span>
            <Link className="subtle-link" href={isDeadSide ? '/dead' : '/active'}>
              {isDeadSide ? 'Dead' : 'Active'}
            </Link>
            <span> / </span>
            <span>{entity.canonical_name}</span>
          </div>

          <div className="detail-header">
            <div>
              <p className="muted" style={{ margin: '0 0 8px', fontSize: '12px' }}>Exchange record</p>
              <h2 style={{ margin: 0, fontSize: '34px', letterSpacing: '-0.04em' }}>{entity.canonical_name}</h2>
              <p className="muted" style={{ marginTop: '10px', lineHeight: 1.7 }}>
                {entity.summary}
              </p>
            </div>

            <div className="chips">
              <span className="chip type">{entity.type.toUpperCase()}</span>
              <span className={chipClass(entity.status)}>{getStatusLabel(entity.status)}</span>
              {entity.death_reason ? (
                <span className="chip reason">{getDeathReasonLabel(entity.death_reason)}</span>
              ) : null}
            </div>
          </div>

          {entity.aliases.length > 0 ? (
            <div className="muted" style={{ fontSize: '13px', lineHeight: 1.7 }}>
              Also known as: {entity.aliases.join(', ')}
            </div>
          ) : null}

          {entity.slug === 'binance' ? (
            <section className="section" aria-label="Binance 2026 incident case file">
              <h4>October 2026 security incident</h4>
              <p className="muted" style={{ marginTop: 0, lineHeight: 1.65 }}>
                Read the evidence-led case report on unauthorized wallet transfers, EIP-7702 observations,
                the preliminary company investigation and unresolved recovery. The canonical event and
                evidence history remains below.
              </p>
              <Link className="archive-link" href="/incidents/binance-2026-security-breach/">
                Open the Binance security incident case file →
              </Link>
            </section>
          ) : null}

          <div className="section">
            <h4>Registry sequence</h4>
            <div className="fact-grid">
              <div className="fact">
                <div className="k">Previous</div>
                <div className="v">
                  {prevEntity ? (
                    <Link className="subtle-link" href={`/exchange/${prevEntity.slug}/`}>
                      ← {prevEntity.canonical_name}
                    </Link>
                  ) : (
                    'No previous entry in this side.'
                  )}
                </div>
              </div>
              <div className="fact">
                <div className="k">Next</div>
                <div className="v">
                  {nextEntity ? (
                    <Link className="subtle-link" href={`/exchange/${nextEntity.slug}/`}>
                      {nextEntity.canonical_name} →
                    </Link>
                  ) : (
                    'No next entry in this side.'
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="section">
            <h4>Key facts</h4>
            <div className="fact-grid">
              <div className="fact">
                <div className="k">Launch date</div>
                <div className="v">{entity.launch_date ?? '—'}</div>
              </div>
              <div className="fact">
                <div className="k">Death date</div>
                <div className="v">{entity.death_date ?? '—'}</div>
              </div>
              <div className="fact">
                <div className="k">Years</div>
                <div className="v">{formatYears(entity.launch_date, entity.death_date)}</div>
              </div>
              <div className="fact">
                <div className="k">Origin</div>
                <div className="v">{entity.country_or_origin ?? '—'}</div>
              </div>
              <div className="fact">
                <div className="k">Confidence</div>
                <div className="v">{entity.confidence}</div>
              </div>
              <div className="fact">
                <div className="k">Last verified</div>
                <div className="v">{formatDate(entity.last_verified_at)}</div>
              </div>
            </div>
          </div>

          <div className="section">
            <h4>URL handling</h4>
            <div className="fact-grid">
              <div className="fact">
                <div className="k">Preferred action</div>
                <div className="v">
                  {prefersArchive
                    ? 'Use archived URL first for historical viewing.'
                    : 'Use current URL handling based on status below.'}
                </div>
              </div>

              <div className="fact">
                <div className="k">URL status</div>
                <div className="v">{getUrlStatusLabel(entity.official_url_status)}</div>
              </div>

              <div className="fact">
                <div className="k">Original URL</div>
                <div className="v">
                  {entity.official_url_original ? (
                    shouldRenderOriginalAsPlainText ? (
                      entity.official_url_original
                    ) : (
                      <a
                        className="subtle-link"
                        href={entity.official_url_original}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {entity.official_url_original}
                      </a>
                    )
                  ) : (
                    '—'
                  )}
                </div>
              </div>

              <div className="fact">
                <div className="k">Archived URL</div>
                <div className="v">
                  {entity.archived_url ? (
                    <a className="archive-link" href={entity.archived_url} target="_blank" rel="noreferrer">
                      View archived site
                    </a>
                  ) : (
                    '—'
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="section">
            <h4>Summary</h4>
            <p className="muted" style={{ margin: 0, lineHeight: 1.7 }}>
              {entity.summary}
            </p>
          </div>

          <div className="section">
            <h4>Timeline</h4>
            <div className="timeline">
              {events.length === 0 ? (
                <div className="event">
                  <div className="event-title">No events yet</div>
                  <p>This record does not have timeline entries yet.</p>
                </div>
              ) : (
                events.map((event) => (
                  <div className="event" key={event.id}>
                    <div className="event-top">
                      <span className="event-title">{event.title}</span>
                      <div className="chips">
                        <span className="chip accent">{formatDate(event.event_date)}</span>
                        <span className="chip type">{event.event_type}</span>
                        <span className="chip reason">{event.impact_level}</span>
                      </div>
                    </div>
                    <p>{event.description}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="section">
            <h4>Evidence</h4>
            <div className="evidence-list">
              {evidence.length === 0 ? (
                <div className="evidence">
                  <div className="evidence-title">No evidence yet</div>
                  <div className="evidence-meta">
                    <span>This record does not yet have supporting items.</span>
                  </div>
                </div>
              ) : (
                evidence.map((item) => (
                  <div className="evidence" key={item.id}>
                    <div className="evidence-title">
                      {item.url ? (
                        <a className="subtle-link" href={item.url} target="_blank" rel="noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </div>
                    <div className="evidence-meta">
                      <span>{item.publisher}</span>
                      <span>{formatDate(item.published_at)}</span>
                      <span>{item.source_type}</span>
                      <span>{item.reliability} reliability</span>
                      <span>{item.claim_scope}</span>
                      {item.archived_url ? (
                        <a className="archive-link" href={item.archived_url} target="_blank" rel="noreferrer">
                          archive
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {hasLineage ? (
            <div className="section">
              <h4>Predecessor and successor records</h4>
              <p className="muted" style={{ marginTop: 0, lineHeight: 1.65 }}>
                The registry keeps each historical identity as its own record, so an acquisition,
                merger, or rebrand links records together instead of redirecting one into
                another. These are the lineage links recorded for {entity.canonical_name}; the
                timeline and evidence above explain what happened between them.
              </p>
              <div className="fact-grid">
                {predecessor ? (
                  <div className="fact">
                    <div className="k">Predecessor</div>
                    <div className="v">
                      <Link className="subtle-link" href={`/exchange/${predecessor.slug}/`}>
                        {predecessor.canonical_name}
                      </Link>
                      {' — '}
                      {getStatusLabel(predecessor.status)}
                    </div>
                  </div>
                ) : null}
                {successor ? (
                  <div className="fact">
                    <div className="k">Successor</div>
                    <div className="v">
                      <Link className="subtle-link" href={`/exchange/${successor.slug}/`}>
                        {successor.canonical_name}
                      </Link>
                      {' — '}
                      {getStatusLabel(successor.status)}
                    </div>
                  </div>
                ) : null}
                {earlierRecords.map((item) => (
                  <div className="fact" key={item.id}>
                    <div className="k">Earlier record linked here</div>
                    <div className="v">
                      <Link className="subtle-link" href={`/exchange/${item.slug}/`}>
                        {item.canonical_name}
                      </Link>
                      {' — '}
                      {getStatusLabel(item.status)}
                      {item.death_date ? `, ${item.death_date.slice(0, 4)}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="section">
            <h4>Related records</h4>
            <div className="fact-grid">
              {relatedEntities.length === 0 ? (
                <div className="fact" style={{ gridColumn: '1 / -1' }}>
                  <div className="k">Related</div>
                  <div className="v">No related records suggested yet.</div>
                </div>
              ) : (
                relatedEntities.map((item) => (
                  <div className="fact" key={item.id}>
                    <div className="k">{item.type.toUpperCase()}</div>
                    <div className="v">
                      <Link className="subtle-link" href={`/exchange/${item.slug}/`}>
                        {item.canonical_name}
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="section">
            <h4>Notes and record state</h4>
            <div className="fact-grid">
              <div className="fact">
                <div className="k">Record note</div>
                <div className="v">{entity.notes ? entity.notes : 'No additional record note yet.'}</div>
              </div>
              <div className="fact">
                <div className="k">Revision state</div>
                <div className="v">
                  Records may be incomplete, approximate, contested, or revised as better evidence becomes available.
                </div>
              </div>
            </div>
          </div>

          <div className="callout">
            This record may be incomplete or revised. Dead-side entries prefer archived URLs over original domains.
            Dates, causes, and classifications may change when stronger evidence becomes available.
            <span> </span>
            <a className="archive-link" href={CONTACT_HREF} target="_blank" rel="noreferrer">
              Contact / corrections
            </a>
          </div>

          <div className="section">
            <h4>Navigation</h4>
            <div className="fact-grid">
              <div className="fact">
                <div className="k">Registry</div>
                <div className="v"><Link className="subtle-link" href="/">Back to home</Link></div>
              </div>
              <div className="fact">
                <div className="k">{isDeadSide ? 'Dead-side' : 'Active-side'}</div>
                <div className="v">
                  <Link className="subtle-link" href={isDeadSide ? '/dead' : '/active'}>
                    Open {isDeadSide ? 'dead' : 'active'} view
                  </Link>
                </div>
              </div>
              <div className="fact">
                <div className="k">Contact / Corrections</div>
                <div className="v">
                  <a className="subtle-link" href={CONTACT_HREF} target="_blank" rel="noreferrer">
                    Open form
                  </a>
                </div>
              </div>
              <div className="fact">
                <div className="k">GitHub Issues</div>
                <div className="v">
                  <a className="subtle-link" href={ISSUES_HREF} target="_blank" rel="noreferrer">
                    Open GitHub issue
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
