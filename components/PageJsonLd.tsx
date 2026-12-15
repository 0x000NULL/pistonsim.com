/**
 * WebPage JSON-LD for a server-rendered page. A plain <script> keeps the block in the static
 * HTML that crawlers fetch; StructuredData's next/script adds it only after hydration. Use it
 * only in server components.
 */
export default function PageJsonLd({
  path,
  name,
  dateModified,
}: {
  path: string
  name: string
  dateModified: string
}): React.ReactElement {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    url: `https://pistonsim.com${path}`,
    inLanguage: 'en',
    dateModified,
    isPartOf: { '@type': 'WebSite', name: 'PISTON', url: 'https://pistonsim.com/' },
  }
  return (
    <script
      type="application/ld+json"
      // '<' escaped so text such as "</script>" can never close the tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
