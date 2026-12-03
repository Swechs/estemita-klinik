import { MapPin, BookOpen } from "lucide-react";
import {
  Book,
  ContactBand,
  FactStrip,
  FAQs,
  GuideCard,
  Kicker,
  Photo,
  ServiceGrid,
  photoAlts,
} from "@/components/Site";
import { visitQuestions } from "@/data/faqs";
import { blogPosts } from "@/data/blog";
import { pageMeta } from "@/lib/schema";

export const metadata = pageMeta(
  "/",
  "Estemita Klinik | Isparta’da cilt bakımı ve lazer epilasyon",
  "Isparta Fatih Mahallesi’nde cilt bakımı, lazer epilasyon, BodyFX, Dermapen ve altın iğne hakkında bilgi alın. Hizmetleri inceleyin, ilk görüşmenizi planlayın.",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-inside">
            <Kicker>Estemita Klinik · Isparta</Kicker>
            <h1>
              Önce cildinizi
              <br />
              <em>tanıyalım.</em>
            </h1>
            <p className="hero-lead">
              Cilt bakımı, lazer epilasyon ve bölgesel vücut bakımı için
              seçeneklerinizi inceleyin. İlk görüşmede sizin için neyin önemli
              olduğunu konuşalım.
            </p>
            <div className="hero-actions">
              <Book pale label="Randevu al" />
              <a className="text-link" href="#hizmetler">
                Hizmetleri incele
              </a>
            </div>
          </div>
        </div>
        <figure className="hero-visual">
          <Photo kind="care" hero alt={photoAlts.care} />
          <figcaption>
            <span className="photo-line" />
            Cilt bakımı <span>·</span> Temsili görsel
          </figcaption>
        </figure>
      </section>
      <FactStrip />
      <section className="wrap section" id="hizmetler">
        <div className="section-head">
          <div>
            <Kicker>Hizmetlerimiz</Kicker>
            <h2>Bakım alanları.</h2>
          </div>
          <a className="text-link" href="/hizmetler">
            Tüm hizmetler
          </a>
        </div>
        <ServiceGrid id="anasayfa-hizmetleri" />
      </section>
      <section className="approach">
        <div className="wrap approach-inner">
          <div className="approach-image">
            <Photo kind="lobby" alt={photoAlts.lobby} />
            <span className="photo-caption">Temsili mekân görseli</span>
          </div>
          <div className="approach-copy">
            <Kicker>İlk ziyaret</Kicker>
            <h2>
              Görüşmenin
              <br />
              <em>başlangıç noktası.</em>
            </h2>
            <p>
              Bazen aradığınız uygulamanın adını biliyorsunuz, bazen yalnızca
              neyi değiştirmek istediğinizi. İlk görüşmeye ikisiyle de
              gelebilirsiniz.
            </p>
            <ul className="plain-steps">
              <li>Beklentinizi ve merak ettiklerinizi paylaşın.</li>
              <li>Önerilen bakımın kapsamını ve ücretini öğrenin.</li>
              <li>Takviminize uyan bir planı birlikte belirleyin.</li>
            </ul>
            <a href="/hakkimizda" className="text-link">
              Merkezimizi tanıyın
            </a>
          </div>
        </div>
      </section>
      <section className="wrap section split-section">
        <div>
          <Kicker>Bakım rehberi</Kicker>
          <h2>
            Randevudan
            <br />
            <em>önce okuyun.</em>
          </h2>
          <a className="text-link" href="/blog">
            <BookOpen size={17} aria-hidden="true" />
            Tüm rehberler
          </a>
        </div>
        <div className="guide-list">
          {[blogPosts[0], blogPosts[1], blogPosts[3]].map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>
      <section className="faq-block">
        <div className="wrap split-section">
          <div>
            <Kicker>Ziyaret bilgileri</Kicker>
            <h2>Sık sorulanlar.</h2>
            <a className="text-link" href="/iletisim">
              <MapPin size={17} aria-hidden="true" />
              Ulaşım ve iletişim
            </a>
          </div>
          <FAQs items={visitQuestions} />
        </div>
      </section>
      <ContactBand />
    </>
  );
}
