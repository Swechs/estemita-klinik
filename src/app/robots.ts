import type { MetadataRoute } from "next";
import { clinicConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${clinicConfig.siteUrl}/sitemap.xml`,
  };
}
