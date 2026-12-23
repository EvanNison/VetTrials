export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PageJsonLd({ url, name, type = "WebPage" }: {
  url: string;
  name: string;
  type?: "WebPage" | "AboutPage";
}) {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": type,
    "@id": url,
    url,
    name,
    inLanguage: "en",
  }} />;
}
