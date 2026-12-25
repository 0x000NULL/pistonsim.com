import { FAQItem } from './types'
import facts from './accuracy.generated.json'
import {
  PUBLISHER,
  accuracyCredit,
  accuracyCsvUrl,
  accuracyParagraph,
  definition,
  downloadUrl,
  release,
  sizeMB,
} from './release'

/**
 * schema.org JSON-LD: one connected @graph per page, rendered into the static HTML by
 * components/StructuredData.tsx. Every graph carries the site, its publisher, the maker and the
 * software, so it resolves on its own; the page node points at them by @id. Every value must
 * match what the site shows, and the release facts come from lib/release.ts.
 *
 * Render a page's graph from its route layout only if no page is nested under that route, since a
 * layout also wraps the nested pages; otherwise render it from the page (as /docs/ does).
 */

type Node = Record<string, unknown>

const SITE = 'https://pistonsim.com'
const WEBSITE = `${SITE}/#website`
const ORGANIZATION = `${SITE}/#organization`
const MAKER = `${SITE}/#maker`
const SOFTWARE = `${SITE}/#software`
const ref = (id: string): Node => ({ '@id': id })

/** Each inner page's label at the end of its breadcrumb trail */
const crumbLabels = {
  '/download/': 'Download',
  '/features/': 'Features',
  '/docs/': 'Docs',
  '/docs/accuracy/': 'Accuracy',
  '/docs/examples/ford-coyote-50/': 'Example report',
  '/docs/quick-start/': 'Quick start',
  '/docs/engine-configuration/': 'Engine configuration',
  '/docs/dyno-simulation/': 'Dyno simulation',
  '/docs/interpreting-results/': 'Interpreting results',
  '/docs/parts/': 'Parts',
  '/docs/workflow/': 'Workflow',
  '/docs/cli/': 'Command line',
  '/docs/troubleshooting/': 'Troubleshooting',
  '/docs/limitations/': 'Limitations',
  '/docs/physics/': 'Physics',
  '/docs/physics/thermodynamics/': 'Thermodynamics',
  '/docs/physics/otto-cycle-assumptions/': 'Otto cycle baseline',
  '/docs/physics/volumetric-efficiency/': 'Volumetric efficiency',
  '/docs/physics/crank-slider-kinematics/': 'Crank-slider kinematics',
  '/docs/physics/force-analysis/': 'Force analysis',
  '/docs/physics/mechanical/': 'Mechanical models',
  '/docs/physics/chen-flynn-friction-model/': 'Chen-Flynn friction',
  '/docs/physics/references/': 'References',
  '/faq/': 'FAQ',
  '/about/': 'About',
  '/pricing/': 'Is it free?',
  '/vs/': 'Compare',
  '/vs/engine-simulator-angethegreat/': 'Engine Simulator',
  '/changelog/': 'Release notes',
  '/changelog/0-2-1-alpha/': '0.2.1-alpha',
  '/changelog/0-1-0-alpha/': '0.1.0-alpha',
  '/contact/': 'Contact',
  '/terms/': 'Terms of Service',
  '/privacy/': 'Privacy Policy',
  '/license/': 'License',
  '/trademarks/': 'Trademarks',
} as const

export type InnerPath = keyof typeof crumbLabels
export type PagePath = '/' | InnerPath

/**
 * An inner page's breadcrumb trail, through every labelled page above it (/docs/accuracy/: Home,
 * Docs, Accuracy). The visible <Breadcrumb> and the BreadcrumbList both read it.
 */
export function breadcrumbs(path: InnerPath): { label: string; href?: string }[] {
  const parents = (Object.keys(crumbLabels) as InnerPath[])
    .filter((p) => p !== path && path.startsWith(p))
    .sort((a, b) => a.length - b.length)
  return [
    { label: 'Home', href: '/' },
    ...parents.map((p) => ({ label: crumbLabels[p], href: p })),
    { label: crumbLabels[path] },
  ]
}

const website: Node = {
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: `${SITE}/`,
  name: 'PISTON',
  alternateName: ['PISTON engine simulator', 'PistonSim'],
  inLanguage: 'en',
  publisher: ref(ORGANIZATION),
}

const organization: Node = {
  '@type': 'Organization',
  '@id': ORGANIZATION,
  name: PUBLISHER,
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/logo.png`, width: 512, height: 512 },
  sameAs: ['https://github.com/pistonsim'],
}

const maker: Node = {
  '@type': 'Person',
  '@id': MAKER,
  name: 'Ethan Aldrich',
  url: 'https://ethanaldrich.org',
  sameAs: ['https://github.com/0x000NULL'],
}

// No rating or review: PISTON has none, so the node is not eligible for the software rich result.
const software: Node = {
  '@type': 'SoftwareApplication',
  '@id': SOFTWARE,
  name: 'PISTON engine simulator',
  alternateName: ['PISTON', 'PistonSim'],
  description: definition,
  disambiguatingDescription:
    'Engine-performance simulator and virtual dyno for 64-bit Windows; unrelated to other products named Piston.',
  url: `${SITE}/`,
  applicationCategory: 'DesignApplication',
  applicationSubCategory: 'Engine simulation and virtual dynamometer',
  operatingSystem: 'Windows (64-bit)',
  // the requirements listed on /download/
  processorRequirements: 'x86-64 CPU with SSE4.2 and POPCNT (x86-64-v2)',
  softwareRequirements: 'OpenGL 3.3 for the GUI; the command-line tool needs no GPU',
  storageRequirements: 'About 20 MB installed',
  softwareVersion: release.version,
  datePublished: release.date,
  downloadUrl: `${SITE}${downloadUrl(release.installer)}`,
  fileSize: `${sizeMB(release.installer)}MB`,
  installUrl: `${SITE}/download/`,
  // the release's own notes page, /changelog/0-2-1-alpha/ for 0.2.1-alpha
  releaseNotes: `${SITE}/changelog/${release.version.replace(/\./g, '-')}/#v${release.version}`,
  license: `${SITE}/license/`,
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: `${SITE}/download/` },
  featureList: [
    'Thermodynamic engine cycle with Wiebe combustion and Woschni heat transfer',
    'Virtual inertia and brake dyno with SAE J1349 correction',
    'Slider-crank kinematics and Chen-Flynn friction',
    'Desktop GUI and command-line tool',
    'CSV and JSON export; self-contained HTML reports',
    'Seeded parts database (alpha)',
    'Turbocharger and supercharger models (unvalidated)',
  ],
  publisher: ref(ORGANIZATION),
  author: ref(MAKER),
  creator: ref(MAKER),
}

/** The page node fields of /about/: it names who builds and who publishes PISTON */
export const aboutPage: Node = {
  '@type': 'AboutPage',
  mentions: [ref(MAKER), ref(ORGANIZATION)],
}

/** The FAQPage fields of /faq/, built from the same array the page renders */
export function faqPage(faqs: FAQItem[]): Node {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

function breadcrumbList(path: InnerPath): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE}${path}#breadcrumb`,
    itemListElement: breadcrumbs(path).map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      item: `${SITE}${crumb.href ?? path}`,
    })),
  }
}

/**
 * The graph of one page. `page` adds to or overrides the page node: aboutPage, accuracyPage, or
 * faqPage().
 */
export function pageGraph(path: PagePath, page: Node = {}): Node {
  const url = `${SITE}${path}`
  const webPage: Node = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    isPartOf: ref(WEBSITE),
    about: ref(SOFTWARE),
    inLanguage: 'en',
    ...(path === '/' ? {} : { breadcrumb: ref(`${url}#breadcrumb`) }),
    ...page,
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      organization,
      maker,
      software,
      webPage,
      ...(path === '/' ? [] : [breadcrumbList(path)]),
    ],
  }
}

/**
 * Dataset node for /docs/accuracy/: the accuracy table shipped in the release and its CSV. Its
 * creator is the publisher's node, by @id.
 *
 * @returns Dataset schema node
 */
export function getAccuracyDatasetSchema(): Node {
  return {
    '@type': 'Dataset',
    '@id': `${SITE}/docs/accuracy/#dataset`,
    name: `PISTON ${facts.version} accuracy: simulated vs. reference peak power and torque, ${facts.engines} engines`,
    description: accuracyParagraph,
    url: `${SITE}/docs/accuracy/`,
    version: facts.version,
    dateModified: facts.generated,
    creator: ref(ORGANIZATION),
    license: 'https://creativecommons.org/licenses/by/4.0/',
    creditText: accuracyCredit,
    distribution: {
      '@type': 'DataDownload',
      encodingFormat: 'text/csv',
      contentUrl: `${SITE}${accuracyCsvUrl}`,
    },
  }
}

/**
 * The page node fields of a docs page: its main entity is a TechArticle about the software, for
 * the release whose shipped docs it renders.
 */
export function techArticle(
  path: InnerPath,
  article: { headline: string; description: string; level: string; dateModified: string }
): Node {
  return {
    mainEntity: {
      '@type': 'TechArticle',
      '@id': `${SITE}${path}#article`,
      headline: article.headline,
      description: article.description,
      proficiencyLevel: article.level,
      dependencies: `PISTON ${release.version} on 64-bit Windows`,
      dateModified: article.dateModified,
      inLanguage: 'en',
      about: ref(SOFTWARE),
      author: ref(ORGANIZATION),
      publisher: ref(ORGANIZATION),
    },
  }
}

/** The page node fields of /docs/accuracy/: the Dataset is its main entity */
export const accuracyPage: Node = { mainEntity: getAccuracyDatasetSchema() }
