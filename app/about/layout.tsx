import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'What Is PISTON? About the Physics-Based Engine Simulator',
  'PISTON is an independent, early-alpha engine simulator for Windows built on published combustion research. Who builds it, why, and what it cannot do yet.'
)

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
