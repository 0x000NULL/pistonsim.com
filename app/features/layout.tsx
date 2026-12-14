import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'Engine Simulator Features: Dyno, Physics, Parts',
  'What the free PISTON engine simulator does today: inertia and brake virtual dyno with SAE J1349 correction, Wiebe/Woschni cycle model, GUI, CLI, CSV.'
)

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
