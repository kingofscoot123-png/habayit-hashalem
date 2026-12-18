import { content } from "@/content";
import { getSiteUrl } from "@/lib/site";

/**
 * Invisible structured data so Google can attach the brand «הקשבה לנפש»
 * to this domain. No visual output.
 */
export function SeoJsonLd() {
  const siteUrl = getSiteUrl();

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: content.brand,
        alternateName: ["הקשבה לנפש", "Hakshava Lanefesh", "hakshava-lanefesh.com"],
        inLanguage: "he-IL",
        description:
          "הקשבה לנפש — קליניקה לטיפול רגשי לילדים, נוער ומבוגרים בראש העין, מיכאל מרום.",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${siteUrl}/#organization`,
        name: content.brand,
        alternateName: [content.person, "Hakshava Lanefesh"],
        url: `${siteUrl}/`,
        telephone: "+972-54-353-4973",
        image: `${siteUrl}/images/michael.jpg`,
        description:
          "הקשבה לנפש — קליניקה לטיפול רגשי לילדים, נוער ומבוגרים בראש העין.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "רחוב סמדר 13",
          addressLocality: "ראש העין",
          addressCountry: "IL",
        },
        areaServed: [
          { "@type": "City", name: "ראש העין" },
          { "@type": "Country", name: "ישראל" },
        ],
        priceRange: "$$",
        sameAs: [content.whatsappHref.split("?")[0]],
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: content.person,
        jobTitle: "מטפל בכיר רגשי · מאסטר טריינר NLP",
        worksFor: { "@id": `${siteUrl}/#organization` },
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/michael.jpg`,
        telephone: "+972-54-353-4973",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
