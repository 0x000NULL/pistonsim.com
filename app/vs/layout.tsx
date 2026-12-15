import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'PISTON vs Engine Simulator, DynoSim and Engine Analyzer',
  'The free PISTON engine simulator next to Engine Simulator, DynoSim6, Dynomation-6, GT-POWER and WAVE: price, platforms, what each models and published accuracy, with sources.'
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
