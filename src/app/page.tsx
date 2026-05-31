import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { GoogleReviews } from "@/components/shared/GoogleReviews";
import { generateFAQSchema } from "@/lib/schema";
import { clinicConfig } from "@/lib/site-config";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { services } from "@/data/services";
import { generalFaqs } from "@/data/faqs";
import {
  ShieldCheck,
  Users,
  Cpu,
  HeartHandshake,
  MapPin,
} from "lucide-react";

const valueProps = [
  {
    icon: ShieldCheck,
    title: "Klinik Hijyen Standartları",
    description:
      "Tüm uygulamalarımızda hijyen protokollerine titizlikle uyulur. Sterilizasyon ve tek kullanımlık malzeme kullanımı önceliğimizdir.",
  },
  {
    icon: Users,
    title: "Uzman Kadro",
    description:
      "Alanında deneyimli ekibimiz, her işlem öncesinde kişiye özel değerlendirme yaparak size uygun bakım planı oluşturur.",
  },
  {
    icon: Cpu,
    title: "Modern Cihaz Teknolojisi",
    description:
      "Güncel ve onaylı cihazlarla çalışarak etkili ve konforlu bir uygulama deneyimi sunmayı hedefliyoruz.",
  },
  {
    icon: HeartHandshake,
    title: "Kişiye Özel Planlama",
    description:
      "Her bireyin cilt yapısı ve ihtiyaçları farklıdır. Uygulamalarımız kişisel değerlendirme sonucuna göre planlanır.",
  },
  {
    icon: MapPin,
    title: "Isparta Merkezi Konum",
    description:
      "Isparta şehir merkezinde, kolay ulaşılabilir konumumuzla randevunuza rahatça gelebilirsiniz.",
  },
];

export default function HomePage() {
  return (
    <>
      <SchemaMarkup data={generateFAQSchema(generalFaqs)} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-luxury-nude via-white to-luxury-rose py-20 md:py-28 lg:py-36">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #5D3A76 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }} />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4">
                Isparta &bull; Profesyonel Cilt Bakımı &amp; Medikal Estetik
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-charcoal leading-tight mb-6">
                Cildinize Değer Katan{" "}
                <span className="text-primary">Profesyonel</span> Bakım
              </h1>
              <p className="text-lg md:text-xl text-luxury-gray leading-relaxed mb-4 max-w-2xl">
                Estemita Klinik olarak Isparta&apos;da cilt bakımı, lazer epilasyon, BodyFX
                bölgesel incelme, Dermapen ve altın iğne uygulamalarında kişiye özel
                değerlendirme yaklaşımıyla hizmet sunuyoruz.
              </p>
              <p className="text-sm text-luxury-gray/70 mb-8">
                Uzman kadromuz eşliğinde, cilt yapınıza uygun bakım planınızı birlikte oluşturalım.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="whatsapp"
                  size="lg"
                  href={getWhatsAppUrl({ source: "homepage", medium: "hero" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-cta"
                >
                  WhatsApp&apos;tan Bilgi Al
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  href="/hizmetler"
                  id="hero-services-cta"
                >
                  Hizmetleri İncele
                </Button>
              </div>
            </div>

            {/* Premium Photo Embed */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-primary/10 aspect-[4/3] sm:aspect-video lg:aspect-[4/5] bg-luxury-cream">
                <img
                  src="/images/skincare_treatment.png"
                  alt="Estemita Klinik Skincare Facial Treatment"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <Section background="white" id="hizmetler">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Hizmetlerimiz
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Sunduğumuz Uygulamalar
            </h2>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Modern cihaz teknolojisi ve uzman kadromuzla Isparta&apos;da profesyonel cilt bakımı ve
              medikal estetik hizmetleri sunuyoruz.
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

      {/* Value Proposition */}
      <Section background="cream" id="neden-estemita">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Neden Estemita Klinik?
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Farkımızı Keşfedin
            </h2>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Isparta&apos;da güvenilir ve profesyonel bir estetik bakım deneyimi için
              doğru adrestesiniz.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valueProps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-luxury-gray leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Google Reviews */}
      <Section background="white" id="yorumlar">
        <Container>
          <div className="text-center mb-12">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Değerlendirmeler
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Danışanlarımızın Görüşleri
            </h2>
          </div>
          <GoogleReviews />
        </Container>
      </Section>

      {/* FAQ */}
      <Section background="cream" id="sss">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Sık Sorulan Sorular
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
                Merak Edilenler
              </h2>
            </div>
            <FAQAccordion items={generalFaqs} />
          </div>
        </Container>
      </Section>

      {/* Ethics Disclaimer */}
      <Section background="white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="border border-primary/20 rounded-2xl p-8 bg-luxury-cream/50">
              <h3 className="font-serif text-lg font-semibold text-luxury-charcoal mb-3">
                Etik Bilgilendirme
              </h3>
              <p className="text-sm text-luxury-gray leading-relaxed">
                Estemita Klinik&apos;te sunulan tüm uygulamalarda sonuçlar kişiden kişiye
                değişebilir. Hiçbir işlem için kesin sonuç taahhüdü verilmemektedir. Her
                uygulama öncesinde uzman değerlendirmesi yapılarak kişiye özel bakım planı
                oluşturulur. Detaylı bilgi ve uygunluk değerlendirmesi için bizimle
                iletişime geçebilirsiniz.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Location & Contact CTA */}
      <Section background="cream" id="konum">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Konum
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
                Isparta Merkez
              </h2>
              <p className="text-luxury-gray leading-relaxed mb-6">
                {clinicConfig.address}
              </p>
              <div className="space-y-3 mb-8">
                <p className="text-luxury-gray">
                  <span className="font-medium text-luxury-charcoal">Telefon: </span>
                  <a href={clinicConfig.phoneHref} className="hover:text-primary transition-colors">
                    {clinicConfig.phoneDisplay}
                  </a>
                </p>
                <p className="text-luxury-gray">
                  <span className="font-medium text-luxury-charcoal">WhatsApp: </span>
                  <a
                    href={clinicConfig.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {clinicConfig.whatsappDisplay}
                  </a>
                </p>
                <p className="text-luxury-gray">
                  <span className="font-medium text-luxury-charcoal">Çalışma Saatleri: </span>
                  {clinicConfig.workingHours}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  href={getWhatsAppUrl({ source: "homepage", medium: "contact-section" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-section-whatsapp"
                >
                  Randevu Talep Et
                </Button>
                <Button
                  variant="secondary"
                  href={clinicConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-section-maps"
                >
                  Google Haritalar&apos;da Aç
                </Button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-video bg-luxury-cream">
              <iframe
                src={clinicConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Estemita Klinik Isparta Konumu"
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
