import { FAQItem } from './types'

/**
 * Generates JSON-LD structured data for SoftwareApplication schema
 * Used on the homepage to describe PISTON software
 *
 * @returns SoftwareApplication schema object
 */
export function getSoftwareApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'PISTON',
    applicationCategory: 'EngineeringApplication',
    applicationSubCategory: 'Engine Simulation Software',
    operatingSystem: 'Windows, macOS, Linux',
    description:
      'Professional-grade engine simulation at enthusiast-accessible pricing. Physics-based thermodynamic modeling for engine builders, tuners, and automotive enthusiasts.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      description: 'Free during alpha development phase',
    },
    featureList: [
      'Virtual dyno with <7% error rate',
      'Real parts database with 50+ components',
      'Thermodynamic engine modeling',
      'Validated against certified GM dyno data',
    ],
    url: 'https://pistonsim.com',
  }
}

/**
 * Generates JSON-LD structured data for Organization schema
 * Used on the about page to describe PISTON as an organization
 *
 * @returns Organization schema object
 */
export function getOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PISTON',
    url: 'https://pistonsim.com',
    logo: 'https://pistonsim.com/og-image.png',
    description: 'Making professional-grade engine simulation accessible to everyone',
    foundingDate: '2024',
    sameAs: [
      // Add social media URLs when available
    ],
  }
}

/**
 * Generates JSON-LD structured data for FAQ schema
 * Used on the FAQ page to display rich results in search
 *
 * @param faqs - Array of FAQ items
 * @returns FAQPage schema object
 */
export function getFAQSchema(faqs: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Generates JSON-LD structured data for WebSite schema
 *
 * @returns WebSite schema object
 */
export function getWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PISTON',
    url: 'https://pistonsim.com',
    description: 'Professional engine simulation software',
  }
}
