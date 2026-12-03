import type { MetadataRoute } from "next";
import { clinicConfig as c, preview } from "@/lib/site-config";
export default function robots(): MetadataRoute.Robots {
  return preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: c.siteUrl + "/sitemap.xml",
      };
}
