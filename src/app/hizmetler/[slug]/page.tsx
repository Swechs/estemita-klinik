import { notFound } from "next/navigation";
import { services, getServiceBySlug } from "@/data/services";
import { getBlogBySlug } from "@/data/blog";
import {
  Book,
  Bread,
  FAQs,
  Kicker,
  Art,
  GuideCard,
  SourceLink,
  VisitCard,
} from "@/components/Site";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { pageMeta, serviceSchema } from "@/lib/schema";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const s = getServiceBySlug((await params).slug);
  return s
    ? pageMeta(
        "/hizmetler/" + s.slug,
        s.title + " | Isparta Estemita Klinik",
        s.short +
          " Isparta Fatih Mahallesi’nde ilk görüşme, uygulama kapsamı ve randevu bilgileri.",
      )
    : {};
}
export default async function Detail({ params }: Props) {
  const s = getServiceBySlug((await params).slug);
  if (!s) notFound();
  const guide = getBlogBySlug(s.guide);
  return (
    <>
      <SchemaMarkup data={serviceSchema(s)} />
      <div className="detail-hero">
        <div className="wrap">
          <Bread
            items={[
              { name: "Hizmetler", path: "/hizmetler" },
              { name: s.title, path: "/hizmetler/" + s.slug },
            ]}
          />
          <div className="detail-head">
            <div>
              <Kicker>Isparta · {s.category}</Kicker>
              <h1>{s.title}</h1>
              <p className="intro">{s.summary}</p>
              <Book topic={s.title} label="Bu hizmeti sor" />
            </div>
            <div className="detail-art">
              <Art service={s} big />
              {s.image && <small>Temsili uygulama görseli</small>}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap content-grid">
        <div className="content-main">
          <section>
            <Kicker>İlk görüşmede</Kicker>
            <h2>{s.factTitle}</h2>
            <div className="fact-list">
              {s.facts.map(([name, body]) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2>Merak edilenler</h2>
            <FAQs items={s.questions} />
          </section>
          {guide && (
            <section>
              <Kicker>İlgili rehber</Kicker>
              <GuideCard guide={guide} />
            </section>
          )}
          <SourceLink source={s.source} />
        </div>
        <VisitCard topic={s.title} />
      </div>
    </>
  );
}
