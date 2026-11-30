import type { ReactNode } from 'react'
import { buildRouteSocialMetadata } from '../../lib/metadata/build-route-social-metadata'

export const metadata = buildRouteSocialMetadata({
  title: 'Data use for organisations',
  description: 'How organisations can use Historical Exchange Index data: periodic reports, custom research, and documented CSV/JSON data files.',
  canonicalPath: '/data-use',
})

export default function DataUseLayout({ children }: { children: ReactNode }) {
  return children
}
