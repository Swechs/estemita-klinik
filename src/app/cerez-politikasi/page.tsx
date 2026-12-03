import { Bread } from "@/components/Site";
import { pageMeta } from "@/lib/schema";
export const metadata = pageMeta(
  "/cerez-politikasi",
  "Çerez politikası | Estemita Klinik",
  "Estemita web sayfalarının çerez kullanımı, site dışı hizmetler ve tarayıcı tercihleri hakkında bilgi edinin.",
);
export default function Cookies() {
  return (
    <article className="wrap legal">
      <Bread
        items={[{ name: "Çerez politikası", path: "/cerez-politikasi" }]}
      />
      <h1>Çerez politikası</h1>
      <p>
        Çerezler, bir sitenin tarayıcınızda saklayabildiği küçük veri
        parçalarıdır. Bu web sitesindeki hizmet kataloğu, menü ve rehberler
        tarayıcınıza reklam veya analiz çerezi yerleştirmeden çalışır.
      </p>
      <h2>Sayfa tercihleri</h2>
      <p>
        Katalogda seçtiğiniz kategori, o sayfa açıkken geçerlidir. Seçiminiz
        için bir ziyaretçi profili oluşturulmaz. Fotoğraflar ve yazı tipleri
        sitenin kendi dosyalarından yüklenir.
      </p>
      <h2>Dış bağlantılar</h2>
      <p>
        WhatsApp, Google Haritalar veya Instagram bağlantısına dokunduğunuzda o
        hizmeti açarsınız. Bu sağlayıcıların sitelerindeki çerezler kendi
        koşullarına tabidir. Erişim denetimi kullanan önizleme platformu da
        oturumunuzu doğrulamak için kendi çerezlerini kullanabilir.
      </p>
      <h2>Tercihler ve iletişim</h2>
      <p>
        Tarayıcınızın gizlilik ayarlarından saklanan çerezleri inceleyebilir,
        silebilir veya kısıtlayabilirsiniz. Sitenin veri kullanımı hakkında{" "}
        <a href="/gizlilik-politikasi">gizlilik politikasını</a> ve{" "}
        <a href="/kvkk">KVKK aydınlatma metnini</a> okuyabilirsiniz.
      </p>
    </article>
  );
}
