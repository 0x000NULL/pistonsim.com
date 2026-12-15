import { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'
import LegalLayout from '@/components/LegalLayout'
import { PUBLISHER, definition } from '@/lib/release'
import { ROUTES } from '@/lib/types'

const title = 'Trademarks and No-Affiliation Notice'

export const metadata: Metadata = pageMetadata(
  title,
  'PISTON is independent: not affiliated with, sponsored or endorsed by any vehicle, engine or software maker it names. Names only identify what is modelled.'
)

// A plain script tag, so the markup is in the static HTML (StructuredData's next/script is not)
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  url: `https://pistonsim.com${ROUTES.TRADEMARKS}`,
  publisher: { '@type': 'Organization', name: PUBLISHER },
}

const h2Class = 'font-display font-bold text-2xl text-cyan mb-4'
const linkClass = 'text-accent-primary hover:underline'

export default function TrademarksPage(): React.ReactElement {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalLayout title={title} lastUpdated="2026-12-14">
        <div className="space-y-12 text-text-secondary">
          <p className="text-lg">
            {definition} PISTON is built by Ethan Aldrich and published by {PUBLISHER}
          </p>

          <div>
            <h2 className={h2Class}>No affiliation</h2>
            <p>
              PISTON is an independent project. It is not affiliated with, endorsed by, sponsored by
              or connected to any vehicle manufacturer, engine or parts maker, ECU vendor,
              forced-induction company or software maker.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>Nominative use only</h2>
            <p className="mb-4">
              This site and the data and documentation shipped with PISTON refer to real engines,
              parts, standards and software by name, such as LS3, 2JZ, SAE J1349, Garrett or
              GT-POWER, only to identify the real-world hardware, standard or product being modelled
              or compared. This is nominative, descriptive use.
            </p>
            <p>
              All such names and marks belong to their respective owners. No claim of ownership,
              partnership, certification or approval is made or implied.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>Modelling, not replication</h2>
            <p className="mb-4">
              The engine and part entries bundled with PISTON are approximations built from
              published specifications, for simulation. They are not the manufacturers&apos;
              official data, nothing is certified, and they may be inaccurate. Do not rely on them
              for purchasing, tuning or engineering decisions.
            </p>
            <p>
              How close PISTON&apos;s results come to published figures is in the{' '}
              <Link href={`${ROUTES.FAQ}#accuracy`} className={linkClass}>
                FAQ
              </Link>
              . What it does not simulate is listed on the{' '}
              <Link href={ROUTES.HELP} className={linkClass}>
                troubleshooting page
              </Link>{' '}
              and in <code>docs\physics\limitations.md</code> in the download.
            </p>
          </div>

          <div>
            <h2 className={h2Class}>Rights holders</h2>
            <p>
              If you hold rights in a name used on this site or in PISTON and believe a reference is
              inappropriate, email{' '}
              <a href="mailto:support@pistonsim.com" className={linkClass}>
                support@pistonsim.com
              </a>{' '}
              or open an issue at{' '}
              <a href="https://github.com/pistonsim/piston/issues" className={linkClass}>
                github.com/pistonsim/piston/issues
              </a>
              , and it will be addressed.
            </p>
          </div>
        </div>
      </LegalLayout>
    </>
  )
}
