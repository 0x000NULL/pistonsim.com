import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'PISTON Changelog: Every Release of the Engine Simulator',
  'Every release of the PISTON engine simulator for 64-bit Windows: its date, downloads and SHA-256 checksums, accuracy figure and what changed.'
)

export default function ChangelogLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
