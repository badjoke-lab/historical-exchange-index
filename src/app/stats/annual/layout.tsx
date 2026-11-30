import type { ReactNode } from 'react'
import { buildRouteSocialMetadata } from '../../../lib/metadata/build-route-social-metadata'

export const metadata = buildRouteSocialMetadata({
  title: 'Annual statistics',
  description:
    'Year-by-year launches, shutdown events, and service-restriction events aggregated from the Historical Exchange Index registry.',
  canonicalPath: '/stats/annual',
})

export default function AnnualStatsLayout({ children }: { children: ReactNode }) {
  return children
}
