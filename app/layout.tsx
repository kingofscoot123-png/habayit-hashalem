import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { SiteBackdrop } from "@/components/SiteBackdrop";
import { asset } from "@/lib/asset";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const SITE_URL = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "הקשבה לנפש · מיכאל מרום",
    template: "%s",
  },
  description:
    "הקשבה לנפש — טיפול רגשי לילדים, נוער ומבוגרים בראש העין. שקט, ביטחון וכלים לחיים.",
  applicationName: "הקשבה לנפש",
  keywords: [
    "הקשבה לנפש",
    "Hakshava Lanefesh",
    "hakshava-lanefesh",
    "טיפול רגשי",
    "מיכאל מרום",
    "ראש העין",
  ],
  authors: [{ name: "מיכאל מרום" }],
  creator: "מיכאל מרום",
  publisher: "הקשבה לנפש",
  alternates: {
    canonical: "/",
    languages: { "he-IL": "/" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: "/",
    siteName: "הקשבה לנפש",
    title: "הקשבה לנפש · מיכאל מרום",
    description: "טיפול רגשי לילדים, נוער ומבוגרים בראש העין. שקט, ביטחון וכלים לחיים.",
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "הקשבה לנפש · משפחה של הורים ושני ילדים",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "הקשבה לנפש · מיכאל מרום",
    description: "טיפול רגשי לילדים, נוער ומבוגרים בראש העין.",
    images: ["/images/og-share.jpg"],
  },
};

const FONTSHARE =
  "https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&f[]=satoshi@700,500,400&display=swap";

const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Assistant:wght@400;500;600;700&family=Heebo:wght@400;500;700;800;900&display=swap";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
      data-scene="hero"
      data-rev="certs-quotes"
      style={{
        ["--font-heebo" as string]: '"Heebo", "Helvetica Neue", Arial, sans-serif',
        ["--font-assistant" as string]: '"Assistant", "Helvetica Neue", Arial, sans-serif',
        ["--artwork-mobile" as string]: `url("${asset("/bg-mobile.jpg")}")`,
        ["--artwork-desktop" as string]: `url("${asset("/bg-desktop.jpg")}")`,
        fontFamily: '"Heebo", "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href={GOOGLE_FONTS} />
        <link rel="stylesheet" href={FONTSHARE} />
      </head>
      <body
        className="studio-body antialiased"
        style={{ fontFamily: '"Assistant", "Helvetica Neue", Arial, sans-serif' }}
      >
        <SeoJsonLd />
        <SiteBackdrop />
        <div className="relative z-10">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
