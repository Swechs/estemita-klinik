import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { clinicConfig } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "Estemita Klinik web sitesi gizlilik politikası. Web sitemizi ziyaretlerinizde toplanan veriler, çerezler ve bilgi güvenliği esaslarımız.",
};

export default function PrivacyPolicyPage() {
  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Gizlilik Politikası" },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Gizlilik Politikası", url: `${clinicConfig.siteUrl}/gizlilik-politikasi` },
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
              Gizlilik Politikası
            </h1>

            <div className="space-y-6 text-luxury-gray leading-relaxed text-sm md:text-base">
              <p>
                <strong>{clinicConfig.name}</strong> (&ldquo;Kliniğimiz&rdquo;) olarak, web sitemizi ziyaret eden
                kullanıcılarımızın gizlilik haklarına saygı duyuyor ve bilgi güvenliğini önemsiyoruz. Bu Gizlilik Politikası,
                sitemizi ziyaret ettiğinizde veya iletişim kanallarımızı kullandığınızda hangi verilerin toplandığını,
                bunların nasıl kullanıldığını ve korunduğunu açıklamaktadır.
              </p>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  1. Toplanan Bilgiler
                </h2>
                <p className="mb-2">
                  Web sitemizi ziyaretiniz sırasında aşağıdaki şekillerde bilgi toplayabiliriz:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Gönüllü Olarak Paylaşılan Bilgiler:</strong> Sitemiz üzerinden WhatsApp butonlarına tıkladığınızda veya telefon numaramızı aradığınızda paylaştığınız iletişim bilgileri ve mesaj içerikleri.</li>
                  <li><strong>Otomatik Toplanan Bilgiler:</strong> Web sitemizin performansını artırmak ve kullanıcı deneyimini iyileştirmek amacıyla çerezler (cookies) ve analiz araçları vasıtasıyla toplanan IP adresi, tarayıcı türü, yönlendirici sayfalar, işletim sistemi ve sitede kalış süresi gibi anonim istatistiksel veriler.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  2. Bilgilerin Kullanım Amaçları
                </h2>
                <p className="mb-2">
                  Toplanan anonim ve kişisel verileriniz yalnızca aşağıdaki amaçlarla kullanılmaktadır:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Sorularınıza, taleplerinize cevap vermek ve randevu işlemlerinizi kolaylaştırmak,</li>
                  <li>Sitemizin kullanılabilirliğini, hızını ve performansını optimize etmek,</li>
                  <li>İstatistiki analizler yaparak web sitemizin içeriklerini ve sunduğumuz hizmetleri geliştirmek,</li>
                  <li>Yasal yükümlülüklerin yerine getirilmesini sağlamak.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  3. Çerezler (Cookies)
                </h2>
                <p>
                  Web sitemiz, ziyaretçilerin kullanım tercihlerini analiz etmek amacıyla tarayıcı çerezleri kullanmaktadır. Çerezler hakkında detaylı bilgiye ve çerez tercihlerinizi nasıl yönetebileceğinize <a href="/cerez-politikasi" className="text-primary hover:underline font-medium">Çerez Politikası</a> sayfamızdan ulaşabilirsiniz.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  4. Bilgi Güvenliği ve Üçüncü Taraflar
                </h2>
                <p>
                  Kliniğimiz, toplanan verilerin yetkisiz erişime, kayba veya çalınmaya karşı korunması için endüstri standartlarında teknik önlemler almaktadır. Sitemiz üzerindeki iletişim verileriniz veya istatistiki kullanım verileriniz yasal zorunluluklar hariç olmak üzere ticari, pazarlama ya da reklam amacıyla üçüncü şahıslarla paylaşılmaz, satılmaz veya kiralanmaz.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  5. Dış Bağlantılar
                </h2>
                <p>
                  Sitemiz, Google Haritalar, Instagram veya diğer sosyal mecralar gibi dış web sitelerine bağlantılar içerebilir. Bu sitelerin kendilerine ait gizlilik politikaları mevcut olup, yönlendirildiğiniz dış sitelerin gizlilik uygulamalarından Kliniğimiz sorumlu tutulamaz. Ziyaret ettiğiniz her sitenin gizlilik politikasını incelemeniz önerilir.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3">
                  6. Güncellemeler ve İletişim
                </h2>
                <p>
                  Kliniğimiz, bu Gizlilik Politikası hükümlerini gerekli gördüğü takdirde web sitesinde yayınlamak suretiyle güncelleyebilir. Güncellenen politika sitede yayınlandığı tarihte yürürlüğe girer. Gizlilik esaslarımız hakkındaki her türlü sorunuz için bizimle <strong>{clinicConfig.phoneDisplay}</strong> veya <strong>{clinicConfig.whatsappDisplay}</strong> numaralı hatlarımız üzerinden iletişime geçebilirsiniz.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
