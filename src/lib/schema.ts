import { clinicConfig } from "@/lib/site-config";

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": clinicConfig.schemaType,
    name: clinicConfig.name,
    description: clinicConfig.tagline,
    url: clinicConfig.siteUrl,
    telephone: "+90 246 260 28 28",
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicConfig.streetAddress,
      addressLocality: clinicConfig.city,
      postalCode: clinicConfig.postalCode,
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinicConfig.geo.lat,
      longitude: clinicConfig.geo.lng,
    },
    openingHoursSpecification: [
      {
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
    ],
    sameAs: [clinicConfig.instagram],
  };
}

export function generateServiceSchema(
  serviceName: string,
  serviceDescription: string,
  serviceUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: serviceDescription,
    url: serviceUrl,
    provider: {
      "@type": clinicConfig.schemaType[0],
      name: clinicConfig.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: clinicConfig.streetAddress,
        addressLocality: clinicConfig.city,
        postalCode: clinicConfig.postalCode,
        addressCountry: "TR",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Isparta",
    },
  };
}

export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      "@type": "Organization",
      name: clinicConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: clinicConfig.name,
    },
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: clinicConfig.name,
    url: clinicConfig.siteUrl,
    description: clinicConfig.tagline,
    publisher: {
      "@type": "Organization",
      name: clinicConfig.name,
    },
  };
}
