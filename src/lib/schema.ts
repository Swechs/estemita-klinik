import type { Metadata } from "next";
import { clinicConfig as c, revisionDate } from "./site-config";
import type { Service } from "@/data/services";
import type { Guide } from "@/data/blog";

export const absolute = (path: string) => new URL(path, c.siteUrl).href;
const businessId = absolute("/#merkez");
const siteId = absolute("/#site");

export function pageMeta(
  path: string,
  title: string,
  description: string,
  article = false,
): Metadata {
  const image = {
    url: absolute("/bakim/paylasim.jpg"),
    width: 1200,
    height: 630,
    alt: "Estemita Klinik, Isparta",
  };
  return {
    title,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      type: article ? "article" : "website",
      title,
      description,
      url: absolute(path),
      locale: "tr_TR",
      siteName: c.name,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export const businessSchema = {
  "@type": "HealthAndBeautyBusiness",
  "@id": businessId,
  name: c.name,
  url: c.siteUrl,
  telephone: c.phoneHref.slice(4),
  hasMap: c.googleMapsUrl,
  sameAs: [c.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress: c.streetAddress,
    addressLocality: "Isparta",
    addressRegion: "Isparta",
    postalCode: c.postalCode,
    addressCountry: "TR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:00",
    closes: "19:00",
  },
  areaServed: { "@type": "City", name: c.city },
};
export const websiteSchema = {
  "@type": "WebSite",
  "@id": siteId,
  url: c.siteUrl,
  name: c.name,
  inLanguage: "tr",
  publisher: { "@id": businessId },
};

export type Crumb = { name: string; path: string };
export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
export function serviceSchema(service: Service) {
  const url = absolute("/hizmetler/" + service.slug);
  return {
    "@type": "Service",
    "@id": url + "#hizmet",
    url,
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    areaServed: { "@type": "City", name: c.city },
    provider: { "@id": businessId },
  };
}
export function articleSchema(guide: Guide) {
  const url = absolute("/blog/" + guide.slug);
  return {
    "@type": "BlogPosting",
    "@id": url + "#yazi",
    headline: guide.title,
    description: guide.excerpt,
    url,
    mainEntityOfPage: url,
    author: { "@id": businessId },
    publisher: { "@id": businessId },
    datePublished: guide.day + "T12:00:00+03:00",
    dateModified: revisionDate + "T12:00:00+03:00",
    inLanguage: "tr",
    citation: guide.source.url,
  };
}
