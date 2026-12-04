import type { MetadataRoute } from "next";
import { getSitemapCategoryPaths } from "@/lib/model-categories";
import { creatorGuideSlugs, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...getSitemapCategoryPaths(),
    ...Array.from(creatorGuideSlugs, (slug) => `/${slug}/`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
