import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { generateLocalBusinessSchema, generateWebsiteSchema } from "@/lib/schema";
import { clinicConfig } from "@/lib/site-config";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5D3A76",
};

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.siteUrl),
  title: {
    default: `${clinicConfig.name} | ${clinicConfig.tagline}`,
    template: `%s | ${clinicConfig.name}`,
  },
  description:
    "Isparta'da profesyonel cilt bakımı, lazer epilasyon, BodyFX, Dermapen ve altın iğne uygulamaları. Kişiye özel değerlendirme ve uzman kadromuzla tanışın.",
  keywords: [
    "Isparta cilt bakımı",
    "Isparta lazer epilasyon",
    "Isparta medikal estetik",
    "Isparta güzellik merkezi",
    "Isparta dermapen",
    "Isparta altın iğne",
    "Isparta BodyFX",
    "Isparta bölgesel incelme",
    "Estemita Klinik",
  ],
  authors: [{ name: clinicConfig.name }],
  creator: clinicConfig.name,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: clinicConfig.name,
    title: `${clinicConfig.name} | ${clinicConfig.tagline}`,
    description:
      "Isparta'da profesyonel cilt bakımı, lazer epilasyon, BodyFX, Dermapen ve altın iğne uygulamaları. Kişiye özel değerlendirme ve uzman kadromuzla tanışın.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${clinicConfig.name} | ${clinicConfig.tagline}`,
    description:
      "Isparta'da profesyonel cilt bakımı, lazer epilasyon, BodyFX, Dermapen ve altın iğne uygulamaları.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: clinicConfig.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <SchemaMarkup data={generateLocalBusinessSchema()} />
        <SchemaMarkup data={generateWebsiteSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
