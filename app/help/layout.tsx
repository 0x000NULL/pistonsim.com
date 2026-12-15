import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'PISTON Troubleshooting: SmartScreen, GUI and CSV Fixes',
  "Fixes for common PISTON problems on Windows: the SmartScreen warning on unsigned builds, a GUI that won't start (OpenGL 3.3), results that won't save."
)

export default function HelpLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/help/')} />
      {children}
    </>
  )
}
