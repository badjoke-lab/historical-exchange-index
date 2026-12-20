import Link from 'next/link'
import type { EntityRecord } from '../../lib/types/entity'
import { STATUS_LABELS } from '../../lib/utils/status-meta'

/**
 * Plain server-rendered links from a statistics breakdown to the records
 * behind it. Callers group the same loader output the counts were computed
 * from, so a group heading and its list cannot disagree.
 */
export function EntityLinks({
  entities,
  detail,
}: {
  entities: EntityRecord[]
  detail?: (entity: EntityRecord) => string
}) {
  const sorted = [...entities].sort((a, b) => a.canonical_name.localeCompare(b.canonical_name))
  return (
    <ul>
      {sorted.map((entity) => (
        <li key={entity.id}>
          <Link href={`/exchange/${entity.slug}/`}>{entity.canonical_name}</Link>
          {' — '}
          {detail ? detail(entity) : `${STATUS_LABELS[entity.status]} · ${entity.type.toUpperCase()}`}
        </li>
      ))}
    </ul>
  )
}

export function entityYears(entity: EntityRecord): string {
  const parts = [STATUS_LABELS[entity.status], entity.type.toUpperCase()]
  if (entity.launch_date) parts.push(`launched ${entity.launch_date.slice(0, 4)}`)
  if (entity.death_date) parts.push(`ended ${entity.death_date.slice(0, 4)}`)
  return parts.join(' · ')
}
