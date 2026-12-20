import Link from 'next/link'
import type { EntityRecord } from '../../lib/types/entity'
import { STATUS_LABELS } from '../../lib/utils/status-meta'
import { DEATH_REASON_LABELS } from '../../lib/utils/death-reason-meta'

type Props = {
  entities: EntityRecord[]
  side: 'dead' | 'active'
}

function entityLine(entity: EntityRecord) {
  const parts = [STATUS_LABELS[entity.status], entity.type.toUpperCase()]
  if (entity.death_reason && entity.death_reason !== 'unknown') {
    parts.push(DEATH_REASON_LABELS[entity.death_reason])
  }
  if (entity.country_or_origin) parts.push(entity.country_or_origin)
  if (entity.launch_date) parts.push(`launched ${entity.launch_date.slice(0, 4)}`)
  return parts.join(' · ')
}

function RecordList({ entities }: { entities: EntityRecord[] }) {
  return (
    <ul>
      {entities.map((entity) => (
        <li key={entity.id}>
          <Link href={`/exchange/${entity.slug}/`}>{entity.canonical_name}</Link>
          {' — '}
          {entityLine(entity)}
        </li>
      ))}
    </ul>
  )
}

/**
 * Complete plain-HTML index of one side of the registry.
 *
 * The filterable explorer above it reads its state from the URL query, so it
 * only exists after client-side JavaScript runs. This section is rendered on
 * the server, which keeps every record reachable by a normal link from this
 * page and readable without JavaScript.
 */
export default function StaticRegistryIndex({ entities, side }: Props) {
  if (side === 'dead') {
    const byYear = new Map<string, EntityRecord[]>()
    for (const entity of entities) {
      const year = entity.death_date ? entity.death_date.slice(0, 4) : 'undated'
      const group = byYear.get(year) ?? []
      group.push(entity)
      byYear.set(year, group)
    }
    const years = [...byYear.keys()].sort((a, b) => {
      if (a === 'undated') return 1
      if (b === 'undated') return -1
      return b.localeCompare(a)
    })

    return (
      <section className="panel longform-panel" aria-labelledby="dead-index">
        <h2 id="dead-index">All {entities.length} dead-side exchange records by year</h2>
        <p>
          This is the complete list of reviewed dead-side records in the registry, grouped by the
          recorded terminal year. Dead-side covers more than shutdowns: merged, acquired, and
          rebranded exchanges are included, so a year group is not a count of businesses that
          closed in that year. The figures describe this reviewed registry, not every exchange
          that has ever operated, and records without a recorded terminal date are listed last
          rather than assigned a year.
        </p>
        {years.map((year) => {
          const group = [...(byYear.get(year) ?? [])].sort((a, b) =>
            a.canonical_name.localeCompare(b.canonical_name),
          )
          return (
            <div key={year}>
              <h3 id={`dead-${year}`}>
                {year === 'undated' ? 'No recorded terminal date' : year} ({group.length})
              </h3>
              <RecordList entities={group} />
            </div>
          )
        })}
      </section>
    )
  }

  const statuses = ['active', 'limited', 'inactive'] as const

  return (
    <section className="panel longform-panel" aria-labelledby="active-index">
      <h2 id="active-index">All {entities.length} active-side exchange records</h2>
      <p>
        This is the complete list of reviewed active-side records in the registry, grouped by
        recorded status. Limited means the venue operates with material restrictions and
        inactive means it still exists but no longer functions as a trading venue, so the
        active-side total is not a count of exchanges you can trade on today. The figures
        describe this reviewed registry, not every exchange currently operating, and each record
        page states when its status was last verified.
      </p>
      {statuses.map((status) => {
        const group = entities
          .filter((entity) => entity.status === status)
          .sort((a, b) => a.canonical_name.localeCompare(b.canonical_name))
        if (group.length === 0) return null
        return (
          <div key={status}>
            <h3 id={`active-${status}`}>
              {STATUS_LABELS[status]} ({group.length})
            </h3>
            <RecordList entities={group} />
          </div>
        )
      })}
    </section>
  )
}
