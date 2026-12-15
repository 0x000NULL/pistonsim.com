import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'
import { release } from '@/lib/release'

export const metadata: Metadata = pageMetadata(
  `PISTON Release Notes: v${release.version} for Windows`,
  `What shipped in PISTON engine simulator v${release.version} for Windows (${release.date}), what is still unvalidated, and where to download it.`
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
