import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'How PISTON Compares with Other Engine Simulation Tools',
  "What the free PISTON engine simulator does and doesn't do compared with 1-D engine simulation codes, and when you need one of those instead."
)

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
