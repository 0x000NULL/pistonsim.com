import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { release, sizeMB } from '@/lib/release'

export const metadata: Metadata = pageMetadata(
  'Download PISTON Engine Simulator for Windows (Free)',
  `Free engine simulator and virtual dyno for 64-bit Windows: ${sizeMB(release.installer)} MB installer or ${sizeMB(release.portable)} MB ZIP, with SHA-256 checksums. No Mac, Linux, mobile or web version.`
)

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
