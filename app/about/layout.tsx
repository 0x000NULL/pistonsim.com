import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { aboutPage, pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'What Is PISTON? About the Physics-Based Engine Simulator',
  'What the PISTON engine simulator is: current release, platform, licence and accuracy facts, who builds it, how it differs and what it is not.'
)

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/about/', aboutPage)} />
      {children}
    </>
  )
}
