import { Bread } from "@/components/Site";
import { pageMeta } from "@/lib/schema";
import { clinicConfig as c } from "@/lib/site-config";
export const metadata = pageMeta(
  "/gizlilik-politikasi",
  "Web sitesi gizlilik politikası | Estemita Klinik",
  "Web sitesini kullanırken hangi iletişim kanallarına yönlendirildiğinizi, teknik kayıtları ve Estemita’nın veri soruları için iletişim bilgisini inceleyin.",
);
export default function Privacy() {
  return (
    <article className="wrap legal">
      <Bread
        items={[{ name: "Gizlilik politikası", path: "/gizlilik-politikasi" }]}
      />
      <h1>Gizlilik politikası</h1>
      <p>
        Bu sayfa, Estemita Klinik web sitesinde gezinirken ve merkezle iletişim
        kurarken kullanılan kanalları açıklar.
      </p>
      <h2>Siteyi ziyaret ederken</h2>
      <p>
        Hizmet ve rehber sayfalarını üyelik açmadan okuyabilirsiniz. Sayfaların
        sunulması sırasında barındırma sağlayıcısı bağlantı zamanı, istenen
        adres ve IP adresi gibi teknik kayıtları işleyebilir. Bu kayıtlar
        sitenin çalışması ve teknik sorunların incelenmesi için kullanılabilir.
      </p>
      <h2>Randevu talebi</h2>
      <p>
        WhatsApp bağlantısı telefonunuzda veya tarayıcınızda bir mesaj taslağı
        açar. Mesajı düzenleyebilir ve kendiniz gönderebilirsiniz. Telefon
        bağlantısı cihazınızın arama ekranını açar. Bu sitede randevu veya
        sağlık bilgisi toplayan bir form bulunmaz.
      </p>
      <h2>Dış hizmetler</h2>
      <p>
        WhatsApp, Instagram ve Google Haritalar bağlantıları sizi ilgili
        sağlayıcının hizmetine götürür. Bu hizmetlerde iletişim kurduğunuzda
        ilgili sağlayıcının kendi gizlilik koşulları da uygulanır.
      </p>
      <h2>Bilgi ve başvuru</h2>
      <p>
        Merkezin kişisel veri işleme faaliyetleri ve başvuru yolları için{" "}
        <a href="/kvkk">KVKK aydınlatma metnini</a> inceleyebilirsiniz.
        Sorularınız için <a href={c.phoneHref}>{c.phoneDisplay}</a> numaralı
        randevu hattına ulaşabilirsiniz.
      </p>
    </article>
  );
}
