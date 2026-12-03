import { notFound } from "next/navigation";
import { blogPosts, getBlogBySlug } from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import { Bread, Kicker, SourceLink, VisitCard } from "@/components/Site";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { articleSchema, pageMeta } from "@/lib/schema";
import { revisionDate } from "@/lib/site-config";
type Props = { params: Promise<{ slug: string }> };
const date = (value: string) =>
  new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(new Date(value + "T12:00:00+03:00"));
export const dynamicParams = false;
export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const g = getBlogBySlug((await params).slug);
  return g
    ? pageMeta(
        "/blog/" + g.slug,
        g.title + " | Estemita Klinik",
        g.excerpt,
        true,
      )
    : {};
}
export default async function GuidePage({ params }: Props) {
  const g = getBlogBySlug((await params).slug);
  if (!g) notFound();
  const s = getServiceBySlug(g.service)!;
  return (
    <>
      <SchemaMarkup data={articleSchema(g)} />
      <div className="sub-hero article-hero">
        <div className="wrap">
          <Bread
            items={[
              { name: "Bakım rehberi", path: "/blog" },
              { name: g.title, path: "/blog/" + g.slug },
            ]}
          />
          <Kicker>{g.category} · Bakım rehberi</Kicker>
          <h1>{g.title}</h1>
          <p>{g.excerpt}</p>
          <div className="byline">
            <a href="/hakkimizda">Estemita Klinik</a>
            <span>
              Yayın <time dateTime={g.day}>{date(g.day)}</time>
            </span>
            <span>
              Güncelleme{" "}
              <time dateTime={revisionDate}>{date(revisionDate)}</time>
            </span>
          </div>
        </div>
      </div>
      <div className="wrap content-grid">
        <article className="content-main article-copy">
          <nav className="contents" aria-label="Yazının içeriği">
            <strong>Bu rehberde</strong>
            {g.sections.map((block, i) => (
              <a href={"#bolum-" + (i + 1)} key={block.heading}>
                {block.heading}
              </a>
            ))}
          </nav>
          {g.sections.map((block, i) => (
            <section id={"bolum-" + (i + 1)} key={block.heading}>
              <h2>{block.heading}</h2>
              <p>{block.text}</p>
            </section>
          ))}
          <section className="checklist">
            <Kicker>Görüşme notlarınız</Kicker>
            <h2>Yanınıza alacağınız sorular</h2>
            <ul>
              {g.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <SourceLink source={g.source} />
          <a className="text-link" href={"/hizmetler/" + s.slug}>
            {s.title} hizmetini incele
          </a>
        </article>
        <VisitCard topic={s.title} />
      </div>
    </>
  );
}
