// Structured data (schema.org) for search engines.
export default function JsonLd({ data }) {
  if (!data) return null
  // Escape "<" so text from the database cannot close the script tag
  const json = JSON.stringify(data).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
