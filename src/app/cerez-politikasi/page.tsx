import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { clinicConfig } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "Estemita Klinik web sitesi çerez politikası. Çerezlerin (cookies) ne olduğu, hangi çerezlerin kullanıldığı ve çerez ayarlarınızı nasıl değiştirebileceğiniz.",
};

export default function CookiePolicyPage() {
  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Çerez Politikası" },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Çerez Politikası", url: `${clinicConfig.siteUrl}/cerez-politikasi` },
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

      <Section background="white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-8 border-b border-gray-100 pb-4">
              Çerez Politikası
            </h1>

            <div className="space-y-6 text-luxury-gray leading-relaxed text-sm md:text-base">
              <p>
                <strong>{clinicConfig.name}</strong> (&ldquo;Kliniğimiz&rdquo;) olarak, web sitemizin verimli çalışmasını sağlamak,
                kullanıcı deneyiminizi optimize etmek ve site istatistiklerini analiz etmek amacıyla çerezler (cookies)
                kullanmaktayız. Sitemizi ziyaret ederek çerezlerin bu politikada belirtilen şekilde kullanılmasını onaylamış olursunuz.
              </p>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  1. Çerez (Cookie) Nedir?
                </h2>
                <p>
                  Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla bilgisayarınıza veya mobil cihazınıza
                  kaydedilen küçük metin dosyalarıdır. Çerezler, web sitesinin daha hızlı çalışmasını, tercihlerinize göre
                  özelleştirilmesini ve site yöneticilerine anonim analiz verileri sunulmasını sağlar. Çerezler cihazınızdaki
                  kişisel dosyalarınıza veya sistem verilerinize erişemez.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  2. Kullanılan Çerez Türleri
                </h2>
                <p className="mb-2">
                  Web sitemizde kullanılan çerezler işlevlerine göre aşağıdaki gruplara ayrılır:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Zorunlu Çerezler:</strong> Web sitemizin temel işlevlerini yerine getirebilmesi, sayfalar arasında güvenli bir şekilde gezinebilmeniz ve site içi temel araçları kullanabilmeniz için gerekli teknik çerezlerdir. Bu çerezler devre dışı bırakılamaz.</li>
                  <li><strong>Performans ve Analiz Çerezleri:</strong> Sitemizi kaç kişinin ziyaret ettiğini, hangi sayfaların daha çok tıklandığını ve ziyaretçilerin sitede nasıl hareket ettiğini anlamamızı sağlayan, tamamen anonim istatistiksel veriler toplayan çerezlerdir (örneğin Google Analytics çerezleri).</li>
                  <li><strong>İşlevsel Çerezler:</strong> Sitemizi bir sonraki ziyaretinizde dil tercihlerinizi, ekran çözünürlüğü gibi kişisel ayarlarınızı hatırlayarak size daha hızlı ve pratik bir gezinme deneyimi sunan çerezlerdir.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  3. Çerezlerin Kullanım Amaçları
                </h2>
                <p className="mb-2">
                  Kliniğimiz çerezleri aşağıdaki amaçlarla kullanmaktadır:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Sitenin çalışma performansını ve hızını artırmak,</li>
                  <li>Kullanıcı tercihlerini hatırlayarak kullanım kolaylığı sunmak,</li>
                  <li>Google Analytics ve Meta Pixel gibi analiz araçlarıyla anonim kullanım eğilimlerini analiz ederek sitemizi geliştirmek,</li>
                  <li>İletişim butonlarının (WhatsApp, Harita yönlendirmesi vb.) işlevselliğini sağlamak.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  4. Çerezleri Nasıl Kontrol Edebilirsiniz?
                </h2>
                <p>
                  Çerezleri kabul etmek veya yönetmek tamamen sizin kontrolünüzdedir. Kullandığınız tarayıcının (Google Chrome,
                  Mozilla Firefox, Safari, Microsoft Edge vb.) ayarlar menüsünden çerezleri tamamen engelleyebilir,
                  cihazınıza yerleştirilmiş çerezleri silebilir ya da yalnızca belirli sitelerden gelen çerezleri kabul edebilirsiniz.
                </p>
                <p className="mt-2">
                  Çerezlerin devre dışı bırakılması durumunda, web sitemizin bazı fonksiyonlarının (örneğin WhatsApp hızlı iletişim hattı veya Google Harita gösterimi gibi entegrasyonlar) tam olarak çalışmayabileceğini hatırlatmak isteriz.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  5. İletişim
                </h2>
                <p>
                  Çerez Politikamız hakkındaki her türlü görüşünüz veya sorunuz için bizimle <strong>{clinicConfig.phoneDisplay}</strong> veya <strong>{clinicConfig.whatsappDisplay}</strong> numaralı hatlarımız üzerinden iletişime geçmekten çekinmeyin.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
