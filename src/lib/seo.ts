import type { Metadata } from "next";

import { publishedRoutes } from "@/data/publishedRoutes";
import { site } from "@/data/site";

export const publicPaths = [
  "/",
  ...Object.values(publishedRoutes.practiceAreas),
  ...Object.values(publishedRoutes.teamMembers),
] as const;

export function absoluteUrl(path: string): string | undefined {
  return site.url ? new URL(path, site.url).href : undefined;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: "website",
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      ...(url ? { url } : {}),
    },
  };
}
