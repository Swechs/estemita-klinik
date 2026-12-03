import { blogPosts } from "@/data/blog";
import {
  Bread,
  Kicker,
  GuideCard,
  ContactBand,
  Photo,
  photoAlts,
} from "@/components/Site";
import { pageMeta } from "@/lib/schema";
export const metadata = pageMeta(
  "/blog",
  "Bakım rehberi | Estemita Klinik Isparta",
  "Cilt bakımı, lazer epilasyon, BodyFX ve mikro iğneleme için ilk görüşme rehberleri. Kaynakları ve merkeze sorabileceğiniz pratik soruları inceleyin.",
);
export default function Guides() {
  const first = blogPosts[0];
  return (
    <>
      <div className="sub-hero">
        <div className="wrap">
          <Bread items={[{ name: "Bakım rehberi", path: "/blog" }]} />
          <Kicker>Estemita Klinik</Kicker>
          <h1>
            Bakım <em>rehberi.</em>
          </h1>
          <p>
            Bir yöntemi anlamak, ilk görüşmeye hazırlanmak veya doğru soruyu
            bulmak için okuyabileceğiniz yazılar.
          </p>
        </div>
      </div>
      <section className="wrap section">
        <a className="feature-guide" href={"/blog/" + first.slug}>
          <div className="feature-photo">
            <Photo kind="care" alt={photoAlts.care} />
          </div>
          <div>
            <Kicker>{first.category}</Kicker>
            <h2>{first.title}</h2>
            <p>{first.excerpt}</p>
            <span className="text-link">Rehberi oku</span>
          </div>
        </a>
        <div className="guide-index">
          <h2>Diğer rehberler</h2>
          <div>
            {blogPosts.slice(1).map((g) => (
              <GuideCard guide={g} key={g.slug} />
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
