import type { Metadata } from 'next'

export const SITE_NAME = 'PISTON'

/** Share image for every page (Open Graph; X/Twitter cards fall back to it) */
export const ogImages = [
  {
    url: '/og-image-v1.png',
    width: 1200,
    height: 630,
    alt: 'PISTON engine simulator and virtual dyno',
  },
]

/**
 * Metadata for a page: a self-canonical ('./' resolves to the page's own URL) and a
 * full share card. A title that already names PISTON is used as written; any other
 * gets the root template's " | PISTON".
 */
export function pageMetadata(title: string, description: string): Metadata {
  const named = title.includes(SITE_NAME)
  return {
    title: named ? { absolute: title } : title,
    description,
    openGraph: {
      title: named ? title : `${title} | ${SITE_NAME}`,
      description,
      url: './',
      siteName: SITE_NAME,
      type: 'website',
      images: ogImages,
    },
    alternates: { canonical: './' },
  }
}
