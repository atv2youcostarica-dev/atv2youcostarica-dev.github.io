import type { MetadataRoute } from "next";
import { basePath, site } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}${basePath}/sitemap.xml`,
    host: site.url,
  };
}
