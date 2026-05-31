import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { CTASection } from "@/components/shared/CTASection";
import { services } from "@/data/services";
import { clinicConfig } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Estemita Klinik'te sunulan medikal cilt bakımı, lazer epilasyon, BodyFX bölgesel incelme, Dermapen mikro iğneleme ve altın iğne uygulamaları hakkında genel bilgiler.",
};

export default function ServicesPage() {
  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hizmetlerimiz" },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Hizmetlerimiz", url: `${clinicConfig.siteUrl}/hizmetler` },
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

      {/* Services Grid Section */}
      <Section background="white">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Uygulamalarımız
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Isparta Estemita Klinik Hizmetleri
            </h1>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Kliniğimizde sunulan tüm profesyonel estetik ve cilt bakımı uygulamaları,
              deneyimli ekibimiz eşliğinde ve kişiye özel seans planlamalarıyla gerçekleştirilir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.shortDescription}
                slug={service.slug}
                icon={service.icon}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Ethics/Standards Info */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl font-bold text-luxury-charcoal mb-4">
              Uygulama Standartlarımız
            </h2>
            <p className="text-luxury-gray leading-relaxed mb-6">
              Estemita Klinik olarak Isparta&apos;da Sağlık Bakanlığı yönergeleri çerçevesinde, hijyenden ödün vermeden çalışıyoruz. Uygulama seanslarında kullanılan tüm cihazlar güncel teknoloji standartlarına uygundur ve her işlem öncesinde kişiye özel detaylı cilt analizi yapılması zorunludur. Kesin sonuç veya yüzde yüz başarı taahhüdünde bulunmuyor, etik ve bilimsel sınırlarda hizmet veriyoruz.
            </p>
          </div>
        </Container>
      </Section>

      {/* Bottom CTA */}
      <CTASection
        title="Size En Uygun Hizmeti Belirleyelim"
        description="Cilt yapınıza ve vücut hedeflerinize uygun uygulamaları seçmek ve ücretsiz bir cilt analizi yaptırmak için hemen bizimle WhatsApp üzerinden iletişime geçebilirsiniz."
      />
    </>
  );
}
