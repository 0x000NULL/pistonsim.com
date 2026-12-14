import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'Is PISTON Free? Pricing and License for the Engine Simulator',
  'PISTON is free to download and use, including commercially, under its end-user licence. No account, no trial, no paid tier today. What could change.'
)

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return <>{children}</>
}
