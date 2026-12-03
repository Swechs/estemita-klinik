import { Bread } from "@/components/Site";
import { clinicConfig } from "@/lib/site-config";
import { pageMeta } from "@/lib/schema";

export const metadata = pageMeta(
  "/kvkk",
  "KVKK aydınlatma metni | Estemita Klinik",
  "Estemita Klinik'in yayımladığı kişisel veri işleme amaçlarını, ilgili kişi haklarını ve yazılı başvuru için iletişim bilgilerini okuyun.",
);
export default function KvkkPage() {
  return (
    <article className="wrap legal">
      <Bread items={[{ name: "KVKK", path: "/kvkk" }]} />
      <h1>Kişisel Verilerin Korunması Kanunu (KVKK) Aydınlatma Metni</h1>

      <div>
        <p>
          <strong>{clinicConfig.name}</strong> (&ldquo;Kliniğimiz&rdquo;)
          olarak, danışanlarımızın, ziyaretçilerimizin ve çalışanlarımızın
          kişisel verilerinin korunmasına büyük önem veriyoruz. 6698 sayılı
          Kişisel Verilerin Korunması Kanunu (&ldquo;Kanun&rdquo;) çerçevesinde,
          veri sorumlusu sıfatıyla kişisel verilerinizi hangi amaçlarla
          işleyeceğimizi, kimlerle paylaşabileceğimizi ve haklarınızı bu
          Aydınlatma Metni ile açıklıyoruz.
        </p>

        <div>
          <h2>1. Veri Sorumlusu</h2>
          <p>
            Kanun uyarınca, <strong>{clinicConfig.name}</strong> (Adres:{" "}
            {clinicConfig.address}) veri sorumlusu sıfatıyla hareket etmektedir.
            Kliniğimiz, verilerinizin güvenli bir şekilde muhafaza edilmesi ve
            hukuka aykırı olarak işlenmesinin önlenmesi amacıyla gerekli her
            türlü teknik ve idari tedbiri almaktadır.
          </p>
        </div>

        <div>
          <h2>2. Kişisel Verilerin İşlenme Amaçları</h2>
          <p>
            Toplanan kişisel verileriniz, Kanun&apos;un 5. ve 6. maddelerinde
            belirtilen kişisel veri işleme şartları dahlinde, aşağıdaki
            amaçlarla işlenmektedir:
          </p>
          <ul>
            <li>
              Randevu süreçlerinin yönetilmesi, takibi ve danışanlarımızın
              bilgilendirilmesi,
            </li>
            <li>
              Kişiye özel cilt bakımı, vücut şekillendirme ve estetik
              protokollerinin planlanması ve yürütülmesi,
            </li>
            <li>
              Uygulama öncesi sağlık durumunuzun ve cilt yapınızın işleme
              uygunluğunun değerlendirilmesi (uzman değerlendirmesi amacıyla),
            </li>
            <li>
              Kliniğimizin yasal yükümlülüklerinin yerine getirilmesi ve resmi
              kurumların taleplerine cevap verilmesi,
            </li>
            <li>
              Hizmet kalitemizin artırılması, danışan memnuniyeti süreçlerinin
              yönetilmesi,
            </li>
            <li>
              İletişim faaliyetlerinin yürütülmesi ve sorularınızın
              yanıtlanması.
            </li>
          </ul>
        </div>

        <div>
          <h2>3. İşlenen Kişisel Veriler</h2>
          <p>Kliniğimiz tarafından işlenen veriler şunları kapsayabilir:</p>
          <ul>
            <li>
              <strong>Kimlik Bilgileri:</strong> Ad, soyad, T.C. kimlik numarası
              (gerekli hallerde), doğum tarihi.
            </li>
            <li>
              <strong>İletişim Bilgileri:</strong> Telefon numarası, e-posta
              adresi, adres bilgileri.
            </li>
            <li>
              <strong>Sağlık ve Uygulama Bilgileri:</strong> Cilt tipi, geçmiş
              cilt tedavileri, alerjik durumlar, kullanılan ilaçlar,
              hamilelik/emzirme bilgisi gibi işlemlerin güvenliğini etkileyecek
              özel nitelikli kişisel veriler.
            </li>
            <li>
              <strong>Görsel Veriler:</strong> Randevu ve seans öncesi/sonrası
              gelişim takibi amacıyla (açık rızanız doğrultusunda) çekilen
              fotoğraflar.
            </li>
          </ul>
        </div>

        <div>
          <h2>4. Kişisel Verilerin Aktarılması</h2>
          <p>
            Kişisel verileriniz, yukarıda belirtilen amaçların
            gerçekleştirilmesi doğrultusunda ve Kanun&apos;un aktarıma ilişkin
            kuralları çerçevesinde; yasal yükümlülüklerimizin yerine getirilmesi
            amacıyla yetkili kamu kurum ve kuruluşlarına, adli makamlara ve
            danışan ilişkileri yönetim sistemleri gibi teknik destek aldığımız
            iş ortaklarımıza (veri işleme sözleşmeleri güvencesiyle)
            aktarılabilmektedir. Kişisel verileriniz açık rızanız olmadan üçüncü
            taraflara ticari veya reklam amacıyla aktarılmaz.
          </p>
        </div>

        <div>
          <h2>5. Haklarınız</h2>
          <p>
            Kanun&apos;un 11. maddesi uyarınca, veri sahibi olarak aşağıdaki
            haklara sahipsiniz:
          </p>
          <ul>
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
            <li>
              İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını
              öğrenme,
            </li>
            <li>
              Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,
            </li>
            <li>
              Eksik veya yanlış işlenmişse düzeltilmesini isteme, Kanun
              çerçevesinde silinmesini veya yok edilmesini talep etme,
            </li>
            <li>
              İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz
              edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz
              etme.
            </li>
          </ul>
          <p>
            Bu haklarınızı kullanmak için, kimliğinizi teyit edici belgeler ile
            birlikte kliniğimizin <strong>{clinicConfig.address}</strong>{" "}
            adresine yazılı olarak başvurabilir veya{" "}
            <strong>{clinicConfig.phoneDisplay}</strong> numaralı telefonumuz
            üzerinden bizimle irtibata geçebilirsiniz.
          </p>
        </div>
      </div>
    </article>
  );
}
