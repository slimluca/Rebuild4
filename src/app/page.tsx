import type { Metadata } from "next";
import { headers } from "next/headers";
import { JsonLd } from "@/components/JsonLd";
import { ViewerShell } from "@/components/SiteShell";
import {
  AvailabilityPulse,
  CreatorBridge,
  FullWidthInfoSection,
  Hero,
  HomeCategoryRail,
  ModelDiscovery,
  PlatformTabs,
} from "@/components/Sections";
import { getModelsByCategory } from "@/lib/model-categories";
import { homeInfoSection } from "@/lib/info-sections";
import { breadcrumbSchema, getLiveModels, getVisitorGeoFromHeaders } from "@/lib/site";

export const metadata: Metadata = {
  title: "Modelle Webcam: directory italiana di stanze live",
  description: "Entra nella directory italiana di Modelle Webcam. Trova le categorie disponibili, scopri come scegliere una stanza e consulta le guide per creator.",
  alternates: { canonical: "https://modellewebcam.com/" },
  other: { rating: "adult" },
  openGraph: {
    title: "Modelle Webcam: directory italiana di stanze live",
    description: "Entra nella directory italiana di Modelle Webcam. Trova le categorie disponibili, scopri come scegliere una stanza e consulta le guide per creator.",
    url: "https://modellewebcam.com/",
    siteName: "Modelle Webcam",
    locale: "it_IT",
    type: "website",
  },
};

export default async function Home() {
  const visitorGeo = getVisitorGeoFromHeaders(await headers());
  const models = getModelsByCategory(
    "modelle-webcam",
    await getLiveModels(80, visitorGeo.country, visitorGeo.region, {
      gender: "f",
      clientIp: visitorGeo.clientIp,
    })
  );

  return (
    <ViewerShell>
      <main>
        <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }])} />
        <PlatformTabs />
        <Hero />
        <ModelDiscovery models={models} track="mw_home" compact />
        <HomeCategoryRail />
        <FullWidthInfoSection content={homeInfoSection} />
        <CreatorBridge />
        <AvailabilityPulse />
      </main>
    </ViewerShell>
  );
}
