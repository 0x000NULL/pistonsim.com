import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'How PISTON Compares with Other Engine Simulation Tools',
  "What the free PISTON engine simulator does and doesn't do compared with 1-D engine simulation codes, and when you need one of those instead."
)

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/vs/')} />
      {children}
    </>
  )
}
