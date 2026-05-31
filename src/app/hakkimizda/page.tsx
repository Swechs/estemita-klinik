import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { CTASection } from "@/components/shared/CTASection";
import { clinicConfig } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { ShieldCheck, HeartHandshake, Award, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Estemita Klinik olarak Isparta'da güzellik ve medikal estetik alanında güvenli, hijyenik ve kişiye özel çözümler sunuyoruz. Hikayemiz ve değerlerimiz.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Profesyonel Yaklaşım",
    description:
      "Tüm uygulamalarımızda bilimsel ve etik standartlara sadık kalıyor, her danışanımız için uzman değerlendirmesi sağlıyoruz.",
  },
  {
    icon: Award,
    title: "Klinik Hijyen",
    description:
      "Hijyen kurallarını en üst düzeyde uyguluyor, Sağlık Bakanlığı onaylı sterilizasyon ve tek kullanımlık ekipmanları tercih ediyoruz.",
  },
  {
    icon: HeartHandshake,
    title: "Kişiye Özel Planlama",
    description:
      "Cildinizin yapısı ve ihtiyaçları size özeldir. Bu nedenle tek tip uygulamalar yerine cilt analizinize göre özelleştirilmiş protokoller hazırlıyoruz.",
  },
  {
    icon: Activity,
    title: "Modern Teknoloji",
    description:
      "Medikal estetik ve cilt bakımı sektöründeki güncel gelişmeleri ve onaylı cihaz teknolojilerini yakından takip ederek kliniğimize entegre ediyoruz.",
  },
];

export default function AboutPage() {
  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hakkımızda" },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Hakkımızda", url: `${clinicConfig.siteUrl}/hakkimizda` },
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

      {/* Story Section */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Biz Kimiz?
              </p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal leading-tight mb-6">
                Güzelliğin Bilimle Buluştuğu Nokta:{" "}
                <span className="text-primary">Estemita Klinik</span>
              </h1>
              <p className="text-luxury-gray leading-relaxed mb-6">
                Estemita Klinik, Isparta&apos;da medikal estetik ve profesyonel cilt bakımı
                alanında yeni bir soluk getirmek amacıyla kurulmuştur. Kuruluşumuzdan bu yana
                temel prensibimiz, güzellik merkezi sıcaklığını, bir klinik disiplini ve
                hijyen güvenliği ile birleştirmek olmuştur.
              </p>
              <p className="text-luxury-gray leading-relaxed mb-6">
                Isparta Fatih Mahallesi&apos;nde yer alan modern kliniğimizde, danışanlarımızın
                kendilerini güvende ve evlerinde hissetmelerini sağlıyoruz. Cilt bakımı, lazer
                epilasyon, bölgesel incelme ve altın iğne gibi birçok popüler uygulamada, cildinizin
                sağlığını ve doğal yapısını korumayı hedefliyoruz.
              </p>
              <p className="text-sm text-luxury-gray/70 italic">
                Unutmayın, her bireyin cilt yapısı ve elde edeceği uygulama sonuçları kişiden kişiye
                farklılık gösterebilir. Kliniğimizde her işlem öncesinde detaylı bir uzman
                değerlendirmesi yapılması esastır.
              </p>
            </div>
            {/* Premium Photo Embed with Glassmorphic Card */}
            <div className="relative rounded-3xl overflow-hidden aspect-square lg:aspect-auto lg:h-[500px] shadow-xl bg-luxury-cream border border-primary/10">
              <img
                src="/images/clinic_lobby.png"
                alt="Estemita Klinik Şık Lobisi"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg text-center">
                <span className="font-serif text-3xl font-bold text-primary block mb-1">
                  %100
                </span>
                <span className="font-medium text-luxury-charcoal text-sm block">
                  Kişiye Özel Değerlendirme &amp; Analiz
                </span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values Section */}
      <Section background="cream">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Değerlerimiz
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Bizi Biz Yapan İlkelerimiz
            </h2>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Size en yüksek standartta hizmet vermek için her adımımızı bu temel değerler çerçevesinde atıyoruz.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-luxury-charcoal mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-luxury-gray leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Team / Consultation Section */}
      <Section background="white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Uzman Ekibimiz
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-6">
              Deneyim ve Güven Bir Arada
            </h2>
            <p className="text-luxury-gray leading-relaxed mb-8">
              Estemita Klinik bünyesinde hizmet veren ekibimiz, alanlarındaki güncel eğitimleri tamamlamış,
              uzun yıllar deneyime sahip profesyonellerden oluşmaktadır. Her bir danışanımıza en doğru ve
              bilimsel yönlendirmeyi yapmak için sürekli kendimizi geliştiriyoruz. Cildinizin hak ettiği özeni
              ve güveni sağlamak adına buradayız.
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/iletisim" variant="secondary">
                Kliniğimizi Ziyaret Edin
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Premium CTA at bottom */}
      <CTASection
        title="Cildinize Hak Ettiği Özeni Gösterin"
        description="Ücretsiz ön değerlendirme ve cilt analiziniz için hemen WhatsApp üzerinden randevu oluşturun, size en uygun bakım protokolünü birlikte belirleyelim."
      />
    </>
  );
}
