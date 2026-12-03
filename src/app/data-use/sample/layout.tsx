import type { ReactNode } from 'react'
import { buildRouteSocialMetadata } from '../../../lib/metadata/build-route-social-metadata'

export const metadata = buildRouteSocialMetadata({
  title: 'Sample report: detailed breakdowns',
  description:
    'A worked sample of the detailed breakdowns a Historical Exchange Index periodic report adds on top of the free public statistics: by business type, recorded death reason, jurisdiction, regulatory action, and lifespan, with scope and missing data stated.',
  canonicalPath: '/data-use/sample',
})

export default function DataUseSampleLayout({ children }: { children: ReactNode }) {
  return children
}
