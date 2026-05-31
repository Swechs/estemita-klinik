import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { BlogCard } from "@/components/shared/BlogCard";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { CTASection } from "@/components/shared/CTASection";
import { blogPosts, getBlogBySlug, getRelatedPosts, type BlogPost } from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import { clinicConfig } from "@/lib/site-config";
import {
  generateArticleSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from "@/lib/schema";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { Clock, Calendar, Tag, ChevronRight } from "lucide-react";

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `${clinicConfig.siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${clinicConfig.siteUrl}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Blog", url: `${clinicConfig.siteUrl}/blog` },
    { name: post.title, url: `${clinicConfig.siteUrl}/blog/${post.slug}` },
  ]);

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.metaDescription,
    url: `${clinicConfig.siteUrl}/blog/${post.slug}`,
    datePublished: post.publishedAt,
  });

  const faqSchema = generateFAQSchema(post.faqs);

  const relatedPosts = getRelatedPosts(post.slug, 3);
  const relatedService = getServiceBySlug(post.relatedServiceSlug);

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <SchemaMarkup data={breadcrumbSchema} />
      <SchemaMarkup data={articleSchema} />
      <SchemaMarkup data={faqSchema} />

      {/* Header section with Breadcrumb */}
      <div className="bg-luxury-cream/40 border-b border-gray-100 py-6">
        <Container>
          <Breadcrumb items={breadcrumbItems} />
        </Container>
      </div>

      {/* Article Header & Meta */}
      <section className="bg-white pt-12 md:pt-16 pb-6 border-b border-gray-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Category badge */}
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-4">
              <Tag className="size-3" /> {post.category}
            </span>

            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-charcoal leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-luxury-gray mb-8">
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4 text-primary" /> {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4 text-primary" /> {post.readingTime} okuma süresi
              </span>
              <span className="flex items-center gap-1.5">
                Yazar: <span className="font-medium text-luxury-charcoal">{clinicConfig.name}</span>
              </span>
            </div>

            <p className="text-lg md:text-xl text-luxury-gray leading-relaxed font-light italic border-l-4 border-primary pl-6 py-2 mb-10">
              {post.excerpt}
            </p>
          </div>
        </Container>
      </section>

      {/* Article Content & Side Column */}
      <Section background="white" className="pt-8">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Content Column */}
            <div className="lg:col-span-8">
              {/* Table of Contents */}
              <div className="rounded-2xl border border-primary/10 bg-luxury-cream/30 p-6 sm:p-8 mb-12">
                <h3 className="font-serif text-lg font-semibold text-luxury-charcoal mb-4">
                  Bu Yazıda Neler Bulacaksınız?
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {post.tableOfContents.map((item, idx) => {
                    const anchor = item.toLowerCase().replace(/[^a-z0-9]/g, "-");
                    return (
                      <li key={idx} className="flex items-start gap-1.5 text-sm">
                        <ChevronRight className="size-4 text-primary shrink-0 mt-0.5" />
                        <a
                          href={`#${anchor}`}
                          className="text-luxury-charcoal hover:text-primary transition-colors hover:underline"
                        >
                          {item}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Sections rendering */}
              <div className="space-y-12">
                {post.content.map((section, index) => {
                  const anchor = section.heading.toLowerCase().replace(/[^a-z0-9]/g, "-");
                  return (
                    <div key={index} id={anchor} className="scroll-mt-24">
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-luxury-charcoal mb-4">
                        {section.heading}
                      </h2>
                      <p className="text-luxury-gray leading-relaxed text-base md:text-lg">
                        {section.body}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Ethics Disclaimer inside Blog */}
              <div className="border border-primary/20 rounded-2xl p-6 bg-luxury-cream/40 mt-16">
                <h4 className="font-serif text-base font-semibold text-luxury-charcoal mb-2">
                  Bilgilendirme Notu
                </h4>
                <p className="text-xs text-luxury-gray leading-relaxed">
                  Blog sayfamızda paylaşılan tüm yazılar genel bilgilendirme amacıyla hazırlanmıştır. Estetik ve cilt bakımı uygulamalarından elde edilecek sonuçlar kişisel fizyolojik özellikler, hormonal denge ve yaşam tarzına bağlı olarak kişiden kişiye farklılık gösterir. Hiçbir uygulama için kesin sonuç vaat edilemez. Doğru planlama için kliniğimizdeki uzman değerlendirmesi zorunludur.
                </p>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
              {/* Related Service Ad */}
              {relatedService && (
                <div className="rounded-2xl border border-primary/10 bg-luxury-cream/40 p-6 sm:p-8 text-center shadow-sm">
                  <span className="text-xs font-semibold uppercase text-primary tracking-wider block mb-2">
                    İlgili Hizmetimiz
                  </span>
                  <h3 className="font-serif text-xl font-bold text-luxury-charcoal mb-3">
                    {relatedService.title}
                  </h3>
                  <p className="text-sm text-luxury-gray leading-relaxed mb-6">
                    {relatedService.shortDescription}
                  </p>
                  <Button
                    variant="primary"
                    href={`/hizmetler/${relatedService.slug}`}
                    className="w-full"
                  >
                    Hizmeti İncele
                  </Button>
                </div>
              )}

              {/* Quick Contact Form link */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-luxury-charcoal mb-3">
                  Ücretsiz Ön Görüşme
                </h3>
                <p className="text-sm text-luxury-gray leading-relaxed mb-6">
                  Cilt tipinizi ve ihtiyaç duyduğunuz bakımları uzman ekibimizle birlikte planlamak için ücretsiz bir ön değerlendirme randevusu alabilirsiniz.
                </p>
                <Button
                  variant="whatsapp"
                  href={getWhatsAppUrl({
                    message: `Merhaba, blogdaki "${post.title}" yazınızı okudum ve bir ön değerlendirme randevusu almak istiyorum.`,
                    source: "blog_sidebar",
                    medium: post.slug,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  WhatsApp Randevu
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Blog Article FAQs */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Sık Sorulan Sorular
              </p>
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal">
                Yazı Hakkında Sıkça Sorulanlar
              </h2>
            </div>
            <FAQAccordion items={post.faqs} />
          </div>
        </Container>
      </Section>

      {/* Related Posts Grid */}
      {relatedPosts.length > 0 && (
        <Section background="white">
          <Container>
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Bunlar Da İlginizi Çekebilir
              </p>
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">
                Diğer Blog Yazılarımız
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <BlogCard
                  key={relatedPost.slug}
                  title={relatedPost.title}
                  excerpt={relatedPost.excerpt}
                  slug={relatedPost.slug}
                  category={relatedPost.category}
                  readingTime={relatedPost.readingTime}
                  publishedAt={relatedPost.publishedAt}
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Bottom CTA */}
      <CTASection
        title="Estemita Klinik Uzmanlığı İle Tanışın"
        description="Isparta merkezdeki kliniğimizde, cilt kalitenizi artırmak ve güzellik hedeflerinize ulaşmak için uzman görüşü eşliğinde seanslarınızı planlayalım."
      />
    </>
  );
}
