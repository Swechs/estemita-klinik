import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/Site";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { clinicConfig, preview } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.siteUrl),
  robots: preview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      },
  icons: { icon: "/bakim/estemita-icon.svg" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#432c42",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <a className="skip" href="#icerik">
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SchemaMarkup data={[businessSchema, websiteSchema]} />
        <script src="/bakim/etkilesim.js" defer />
      </body>
    </html>
  );
}
