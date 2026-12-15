import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'What Is PISTON? About the Physics-Based Engine Simulator',
  'PISTON is an independent, early-alpha engine simulator for Windows built on published combustion research. Who builds it, why, and what it cannot do yet.'
)

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/about/', { '@type': 'AboutPage' })} />
      {children}
    </>
  )
}
