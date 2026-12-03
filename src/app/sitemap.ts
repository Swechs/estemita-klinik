import type { MetadataRoute } from "next";
import { absolute } from "@/lib/schema";
import { policyPaths, preview } from "@/lib/site-config";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
export default function sitemap(): MetadataRoute.Sitemap {
  if (preview) return [];
  return [
    "/",
    "/hakkimizda",
    "/hizmetler",
    "/blog",
    "/iletisim",
    ...policyPaths,
    ...services.map((s) => "/hizmetler/" + s.slug),
    ...blogPosts.map((g) => "/blog/" + g.slug),
  ].map((path) => ({ url: absolute(path) }));
}
