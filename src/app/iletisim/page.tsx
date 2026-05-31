import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ContactCard } from "@/components/shared/ContactCard";
import { GoogleReviews } from "@/components/shared/GoogleReviews";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { CTASection } from "@/components/shared/CTASection";
import { clinicConfig } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Isparta'daki medikal estetik ve cilt bakımı kliniğimiz Estemita Klinik ile iletişime geçin. Telefon, WhatsApp hattı, adres, çalışma saatleri ve harita konumu.",
};

export default function ContactPage() {
  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "İletişim" },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "İletişim", url: `${clinicConfig.siteUrl}/iletisim` },
  ]);

  return (
    <>
      <SchemaMarkup data={breadcrumbSchema} />

      {/* Header section with Breadcrumb */}
      <div className="bg-luxury-cream/40 border-b border-gray-100 py-6">
        <Container>
          <Breadcrumb items={breadcrumbItems} />
        </Container>
      </div>

      {/* Contact Grid Section */}
      <Section background="white">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              İletişime Geçin
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Estemita Klinik Isparta İletişim Bilgileri
            </h1>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Sorularınız, detaylı bilgi talepleriniz veya randevu işlemleriniz için aşağıdaki kanallardan bize ulaşabilir veya kliniğimizi ziyaret edebilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-16">
            {/* Contact details */}
            <div className="lg:col-span-1">
              <ContactCard />
            </div>

            {/* Google Maps embed */}
            <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-[500px]">
              <iframe
                src={clinicConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Estemita Klinik Isparta Harita Konumu"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Google Reviews */}
      <Section background="cream" id="yorumlar">
        <Container>
          <div className="text-center mb-12">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Yorumlar
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Danışanlarımızın Deneyimleri
            </h2>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Kliniğimizde cilt bakımı, lazer epilasyon ve vücut şekillendirme alanlarında hizmet almış danışanlarımızın Google Haritalar üzerindeki geri bildirimleri.
            </p>
          </div>
          <GoogleReviews />
        </Container>
      </Section>

      {/* Footer CTA */}
      <CTASection
        title="Estemita Klinik'te Randevunuzu Planlayın"
        description="Isparta Fatih Mahallesi'nde yer alan kliniğimizde, size özel cilt analizi ve uzman görüşü eşliğinde seanslarımızı planlayalım. Randevu için WhatsApp'tan yazın."
      />
    </>
  );
}
