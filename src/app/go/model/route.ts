import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site";
import { getCategoryBySlug, getCategoryModelOptions } from "@/lib/model-categories";
import { getModelRedirectUrl, getVisitorGeoFromHeaders } from "@/lib/models";
import { isTrackValue, withAttribution, withChaturbateAttribution } from "@/lib/affiliate-attribution.mjs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const provider = url.searchParams.get("provider");
  const username = url.searchParams.get("username");
  const performerId = username ?? url.searchParams.get("performerId") ?? url.searchParams.get("id");
  const track = url.searchParams.get("track");
  const category = getCategoryBySlug(url.searchParams.get("category") ?? "");
  const fallback = new URL("/modelle-webcam/", siteUrl);
  const visitorGeo = getVisitorGeoFromHeaders(request.headers);
  const feedDestination = performerId
    ? await getModelRedirectUrl(performerId, visitorGeo.country, visitorGeo.region, {
        ...(category ? getCategoryModelOptions(category) : {}),
        clientIp: visitorGeo.clientIp,
        provider: provider === "chaturbate" ? provider : undefined,
      })
    : undefined;
  if (feedDestination) {
    const destination = withChaturbateAttribution(feedDestination, track);
    if (destination) {
      const response = NextResponse.redirect(destination);
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }
  }

  const template = process.env.MODEL_DESTINATION_URL;

  if (!template) {
    const response = NextResponse.redirect(fallback);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  const templatedDestination = performerId ? template.replace("{id}", encodeURIComponent(performerId)) : template;
  const destination = isTrackValue(track) ? withAttribution(templatedDestination, track) : templatedDestination;
  const response = NextResponse.redirect(destination);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
