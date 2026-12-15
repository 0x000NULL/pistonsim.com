import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import Button from '@/components/Button'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { futurePriceAnswer } from '@/lib/faq'
import { freeAnswer } from '@/lib/release'
import { breadcrumbs } from '@/lib/structuredData'

export default function PricingPage(): React.ReactElement {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        <section className="container-custom py-20 md:py-32 max-w-3xl">
          <Breadcrumb items={breadcrumbs('/pricing/')} className="mb-8" />
          <h1 className="font-mono text-4xl md:text-6xl lg:text-7xl font-bold mb-10 uppercase">
            Is the PISTON engine simulator free?
          </h1>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-6">
            {freeAnswer}
          </p>
          <p className="text-lg mb-16">
            <Link href="/license/" className="text-accent-primary hover:underline">
              Read the licence
            </Link>
          </p>

          <h2 className="font-mono text-2xl md:text-3xl font-bold mb-4">What could change</h2>
          <p className="text-lg text-text-secondary leading-relaxed mb-6">{futurePriceAnswer}</p>
          <p className="text-lg mb-16">
            <Link href="/changelog/" className="text-accent-primary hover:underline">
              Release notes
            </Link>
          </p>
          <p className="text-lg mb-16">
            <Link href="/shops/" className="text-accent-primary hover:underline">
              Run a shop with an engine dyno? Help validate PISTON
            </Link>
          </p>

          <Button href="/download/" size="lg">
            Download for Windows (free)
          </Button>
        </section>
      </main>
      <Footer />
    </>
  )
}
