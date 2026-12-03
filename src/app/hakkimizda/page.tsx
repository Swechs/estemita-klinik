import {
  Bread,
  Kicker,
  Photo,
  photoAlts,
  Book,
  SourceLink,
  ContactBand,
} from "@/components/Site";
import { pageMeta } from "@/lib/schema";
import { clinicConfig as c } from "@/lib/site-config";
export const metadata = pageMeta(
  "/hakkimizda",
  "Merkezimiz ve ilk görüşme | Estemita Klinik Isparta",
  "Isparta Fatih Mahallesi’ndeki Estemita Klinik’in bakım alanlarını, ilk görüşme yaklaşımını ve rehberlerin nasıl hazırlandığını öğrenin.",
);
export default function About() {
  return (
    <>
      <div className="detail-hero">
        <div className="wrap">
          <Bread items={[{ name: "Merkezimiz", path: "/hakkimizda" }]} />
          <div className="detail-head">
            <div>
              <Kicker>Isparta · Fatih Mahallesi</Kicker>
              <h1>
                Estemita <em>Klinik.</em>
              </h1>
              <p className="intro">
                Koç İş Merkezi’nin ikinci katında, cilt bakımı, epilasyon ve
                bölgesel vücut bakımı hakkında bilgi almak için bize
                ulaşabilirsiniz. İlk görüşmede beklentinizi dinliyor, ilgi
                duyduğunuz uygulamanın kapsamını konuşuyoruz.
              </p>
              <Book label="İlk görüşmeyi planla" />
            </div>
            <figure className="about-photo">
              <Photo kind="lobby" hero alt={photoAlts.lobby} />
              <figcaption>Temsili mekân görseli</figcaption>
            </figure>
          </div>
        </div>
      </div>
      <section className="wrap content-grid">
        <div className="content-main">
          <section>
            <Kicker>Görüşme yaklaşımımız</Kicker>
            <h2>Önce sorularınız.</h2>
            <p>
              Bir bakım seçerken uygulamanın adını bilmek tek başına yeterli
              olmayabilir. Planlanan alanı, önerinin gerekçesini, kimin
              uygulayacağını ve evdeki rutininize etkisini konuşmak için zaman
              ayırabilirsiniz.
            </p>
            <p>
              Merkezde sunulan beş hizmeti ayrı sayfalarda anlattık. Her birinde
              kapsamı, ilk görüşmeye hazırlık sorularını ve ilgili rehberi
              bulabilirsiniz.
            </p>
            <a className="text-link" href="/hizmetler">
              Hizmetleri incele
            </a>
          </section>
          <section>
            <h2>Rehberler nasıl hazırlanıyor?</h2>
            <p>
              Estemita Klinik, sitedeki bakım rehberlerinin yayıncısıdır. Her
              rehberde kullanılan dış kaynağı, ilk yayın ve son düzenleme
              tarihini görebilirsiniz. Merkeze özgü randevu ve ulaşım bilgileri
              iletişim sayfasında bir arada yer alır.
            </p>
            <p>
              Bir bilgi için düzeltme iletmek veya bir uygulayıcının mesleki
              unvanını ve deneyimini öğrenmek isterseniz randevu hattımızdan
              bize ulaşabilirsiniz.
            </p>
            <a className="text-link" href="/blog">
              Bakım rehberlerini oku
            </a>
          </section>
        </div>
        <aside className="visit-card">
          <span className="subtle-label">Ziyaret bilgileri</span>
          <h2>Merkeze ulaşım.</h2>
          <p>{c.address}</p>
          <p>
            {c.hours}
            <br />
            Pazar kapalı
          </p>
          <a
            className="button button-pale"
            href={c.googleMapsUrl}
            data-action="maps_click"
          >
            Yol tarifi al
          </a>
        </aside>
      </section>
      <ContactBand />
    </>
  );
}
