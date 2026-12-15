import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'PISTON Changelog: Every Release of the Engine Simulator',
  'Every release of the PISTON engine simulator for 64-bit Windows: its date, downloads and SHA-256 checksums, accuracy figure and what changed.'
)

export default function ChangelogLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/changelog/')} />
      {children}
    </>
  )
}
