import type { ReactNode } from 'react'
import { buildRouteSocialMetadata } from '../../../lib/metadata/build-route-social-metadata'

export const metadata = buildRouteSocialMetadata({
  title: 'Countries & origins',
  description:
    'Every Historical Exchange Index exchange record grouped by its recorded country or origin, including global and chain-ecosystem origins.',
  canonicalPath: '/stats/origins',
})

export default function OriginsStatsLayout({ children }: { children: ReactNode }) {
  return children
}
