import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { faqData } from '@/lib/faq'
import { faqPage, pageGraph } from '@/lib/structuredData'

export const metadata: Metadata = pageMetadata(
  'PISTON FAQ: Is It Free? Mac or Mobile? How Accurate?',
  'Straight answers on the PISTON engine simulator: free for any use, 64-bit Windows only (no Mac, Linux or mobile app), early alpha, measured accuracy.'
)

export default function FAQLayout({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <>
      <StructuredData data={pageGraph('/faq/', faqPage(faqData))} />
      <Header />
      {children}
      <Footer />
    </>
  )
}
