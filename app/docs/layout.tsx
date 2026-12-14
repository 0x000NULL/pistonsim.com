import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'PISTON Docs: Quick Start, CLI Commands and Engine Configs',
  'How to use the PISTON engine simulator: your first dyno pull in the GUI, the simulate, report and export commands, and the engine config JSON format.'
)

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
