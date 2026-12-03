import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { brand, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Modelle webcam live online con profili e categorie",
  description:
    "Scopri modelle webcam online con anteprime live, profili HD, nuove camgirl e categorie aggiornate per trovare stanze disponibili in modo rapido e discreto.",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Modelle webcam live online con profili e categorie",
    description:
      "Scopri modelle webcam online con anteprime live, profili HD, nuove camgirl e categorie aggiornate per trovare stanze disponibili in modo rapido e discreto.",
    url: siteUrl,
    siteName: brand,
    locale: "it_IT",
    type: "website",
    images: [{ url: "/images/modelle-webcam-hero.jpg", width: 1200, height: 630, alt: brand }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand,
    url: siteUrl,
    logo: `${siteUrl}/images/modelle-webcam-logo.png`,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand,
    url: siteUrl,
    inLanguage: "it-IT",
  };

  return (
    <html lang="it" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        <JsonLd data={organization} />
        <JsonLd data={website} />
        {children}
      </body>
    </html>
  );
}
