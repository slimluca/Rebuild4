import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ViewerShell } from "@/components/SiteShell";
import {
  CreatorBridge,
  FullWidthInfoSection,
  ModelDiscovery,
  PlatformTabs,
} from "@/components/Sections";
import { getModelsByCategory } from "@/lib/model-categories";
import { webcamHubInfoSection } from "@/lib/info-sections";
import { breadcrumbSchema, getLiveModels, getVisitorGeoFromHeaders, siteUrl } from "@/lib/site";

const title = "Modelle webcam online: stanze live e categorie";
const description =
  "Sfoglia le stanze webcam online e controlla le anteprime disponibili. Esplora le selezioni HD, i nuovi profili e le stanze che indicano la lingua italiana.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/modelle-webcam/` },
  other: { rating: "adult" },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/modelle-webcam/`,
    siteName: "Modelle Webcam",
    locale: "it_IT",
    type: "website",
  },
};

export default async function ModelleWebcamPage() {
  const visitorGeo = getVisitorGeoFromHeaders(await headers());
  const models = getModelsByCategory(
    "modelle-webcam",
    await getLiveModels(100, visitorGeo.country, visitorGeo.region, {
      gender: "f",
      clientIp: visitorGeo.clientIp,
    })
  );

  return (
    <ViewerShell>
      <main>
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Modelle webcam online", path: "/modelle-webcam/" },
          ])}
        />
        <PlatformTabs />
        <section className="browse-hero">
          <div>
            <p className="eyebrow">Profili live</p>
            <h1>Modelle webcam online</h1>
          </div>
          <Link className="btn btn-primary" href="#online">
            Vedi le stanze online
          </Link>
        </section>
        <ModelDiscovery models={models} track="mw_hub" page showCategories />
        <FullWidthInfoSection content={webcamHubInfoSection} />
        <CreatorBridge />
      </main>
    </ViewerShell>
  );
}
