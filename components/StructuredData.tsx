interface StructuredDataProps {
  data: Record<string, unknown>
}

/**
 * A page's JSON-LD as a plain script element, so it is in the static HTML that crawlers fetch
 * rather than injected after hydration. Render exactly one per page (lib/structuredData.ts
 * pageGraph).
 *
 * @param data - The structured data object to be serialized
 * @returns Script element with the JSON-LD data
 */
export default function StructuredData({ data }: StructuredDataProps): React.ReactElement {
  return (
    <script
      type="application/ld+json"
      // '<' written as \u003c, so no string in the data can close the tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
