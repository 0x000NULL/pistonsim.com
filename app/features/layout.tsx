import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'Engine Simulator Features: Dyno, Physics, Parts',
  'What the free PISTON engine simulator does today: inertia and brake virtual dyno with SAE J1349 correction, Wiebe/Woschni cycle model, GUI, CLI, CSV.'
)

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/features/')} />
      {children}
    </>
  )
}
