import type { MetadataRoute } from "next";
import { games } from "@/data/games";
import { absoluteUrl, siteUrl } from "@/lib/deployment";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...games.map((game) => ({
      url: absoluteUrl(`/games/${game.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
