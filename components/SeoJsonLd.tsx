import { content } from "@/content";

/**
 * Invisible structured data for Google (LocalBusiness / therapist clinic).
 * No visual output.
 */
export function SeoJsonLd() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://habayit-hashalem.vercel.app"
  ).replace(/\/$/, "");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: content.brand,
        inLanguage: "he-IL",
        description:
          "טיפול רגשי לילדים, נוער ומבוגרים בראש העין. שקט, ביטחון וכלים לחיים.",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${siteUrl}/#organization`,
        name: `${content.brand} · ${content.person}`,
        alternateName: [content.brand, content.person, "Habayit Hashalem"],
        url: `${siteUrl}/`,
        telephone: "+972-54-353-4973",
        image: `${siteUrl}/images/michael.jpg`,
        description:
          "קליניקה לטיפול רגשי לילדים, נוער ומבוגרים בראש העין. NLP, TAT, TFT, Access Bars וליווי אישי.",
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
        knowsAbout: [
          "טיפול רגשי",
          "טיפול רגשי לילדים",
          "טיפול רגשי לנוער",
          "טיפול רגשי למבוגרים",
          "חרדה",
          "טראומה",
          "NLP",
          "Access Bars",
          "קשב וריכוז",
        ],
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
        address: {
          "@type": "PostalAddress",
          streetAddress: "רחוב סמדר 13",
          addressLocality: "ראש העין",
          addressCountry: "IL",
        },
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
