import type { Metadata } from 'next'
import StructuredData from '@/components/StructuredData'
import { pageMetadata } from '@/lib/seo'
import { pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'Contact PISTON: Engine Simulator Support by Email',
  'Email support@pistonsim.com about the PISTON engine simulator. Include the version (piston.exe version), what you ran and what happened.'
)

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/contact/')} />
      {children}
    </>
  )
}
