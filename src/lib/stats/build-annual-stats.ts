import { loadEntities } from '../data/load-entities'
import { loadEvents } from '../data/load-events'
import type { EventType } from '../types/event'

/**
 * Annual statistics view for /stats/annual/.
 *
 * Every figure is aggregated at build time from the same canonical records
 * that feed buildStatsView() (base canonical arrays plus reviewed record
 * bundles, via loadEntities / loadEvents). Nothing is hard-coded: when the
 * registry grows, this page's numbers move with it.
 *
 * Definitions (also stated on the page itself):
 * - Launches: entities whose recorded launch_date falls in the year.
 *   Entities without a launch date are excluded and counted as missing.
 * - Shutdown events: recorded timeline events of type shutdown_announced or
 *   shutdown_effective in the year. One closure can produce two events
 *   (announcement and effective date, sometimes in different years), so this
 *   counts events, not distinct exchanges.
 * - Service-restriction events: recorded timeline events of type
 *   regulatory_action, withdrawal_suspended, deposit_suspended, or
 *   trading_halted in the year. Regulatory actions are also shown separately
 *   as a subset.
 * - Events without an event_date are excluded from every year and counted
 *   as missing.
 */
export const SHUTDOWN_EVENT_TYPES: EventType[] = ['shutdown_announced', 'shutdown_effective']

export const RESTRICTION_EVENT_TYPES: EventType[] = [
  'regulatory_action',
  'withdrawal_suspended',
  'deposit_suspended',
  'trading_halted',
]

export interface AnnualStatsRow {
  year: number
  launches: number
  shutdown_events: number
  restriction_events: number
  regulatory_events: number
  total_events: number
}

export interface AnnualStatsView {
  generated_at: string
  totals: {
    total_entities: number
    total_events: number
  }
  coverage: {
    launch_date_known: number
    launch_date_unknown: number
    death_date_known: number
    event_date_known: number
    event_date_unknown: number
  }
  rows: AnnualStatsRow[]
}

function toYear(value: string | null | undefined): number | null {
  if (!value) return null
  const match = value.match(/(\d{4})/)
  return match ? Number(match[1]) : null
}

export function buildAnnualStatsView(): AnnualStatsView {
  const entities = loadEntities()
  const events = loadEvents()

  const shutdownTypes = new Set<EventType>(SHUTDOWN_EVENT_TYPES)
  const restrictionTypes = new Set<EventType>(RESTRICTION_EVENT_TYPES)

  const byYear = new Map<number, AnnualStatsRow>()

  function rowFor(year: number): AnnualStatsRow {
    const existing = byYear.get(year)
    if (existing) return existing
    const row: AnnualStatsRow = {
      year,
      launches: 0,
      shutdown_events: 0,
      restriction_events: 0,
      regulatory_events: 0,
      total_events: 0,
    }
    byYear.set(year, row)
    return row
  }

  let launchDateKnown = 0
  let deathDateKnown = 0

  entities.forEach((entity) => {
    const launchYear = toYear(entity.launch_date)
    if (launchYear) {
      launchDateKnown += 1
      rowFor(launchYear).launches += 1
    }
    if (toYear(entity.death_date)) deathDateKnown += 1
  })

  let eventDateKnown = 0

  events.forEach((event) => {
    const eventYear = toYear(event.event_date)
    if (!eventYear) return
    eventDateKnown += 1
    const row = rowFor(eventYear)
    row.total_events += 1
    if (shutdownTypes.has(event.event_type)) row.shutdown_events += 1
    if (restrictionTypes.has(event.event_type)) row.restriction_events += 1
    if (event.event_type === 'regulatory_action') row.regulatory_events += 1
  })

  const rows = Array.from(byYear.values()).sort((a, b) => a.year - b.year)

  return {
    generated_at: new Date().toISOString(),
    totals: {
      total_entities: entities.length,
      total_events: events.length,
    },
    coverage: {
      launch_date_known: launchDateKnown,
      launch_date_unknown: entities.length - launchDateKnown,
      death_date_known: deathDateKnown,
      event_date_known: eventDateKnown,
      event_date_unknown: events.length - eventDateKnown,
    },
    rows,
  }
}
