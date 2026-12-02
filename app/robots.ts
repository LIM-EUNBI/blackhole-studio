import type { MetadataRoute } from "next";
import { absoluteUrl, basePath } from "@/lib/deployment";

export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: basePath ? `${basePath}/` : "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
