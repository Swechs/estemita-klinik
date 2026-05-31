import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { BlogCard } from "@/components/shared/BlogCard";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { CTASection } from "@/components/shared/CTASection";
import { blogPosts } from "@/data/blog";
import { clinicConfig } from "@/lib/site-config";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Estemita Klinik blog sayfasında cilt bakımı rehberleri, lazer epilasyon tüyoları, bölgesel zayıflama hakkında bilmeniz gerekenler ve güzellik dünyasından güncel bilgiler.",
};

export default function BlogIndexPage() {
  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Blog" },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Blog", url: `${clinicConfig.siteUrl}/blog` },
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

      {/* Blog Grid Section */}
      <Section background="white">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
              Estemita Günlüğü
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-luxury-charcoal mb-4">
              Güzellik &amp; Cilt Bakımı Hakkında Her Şey
            </h1>
            <p className="text-luxury-gray max-w-2xl mx-auto">
              Isparta&apos;da daha sağlıklı, canlı ve pürüzsüz bir cilde sahip olmanız için
              hazırladığımız bilimsel, etik ve pratik bakım önerilerini keşfedin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard
                key={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                slug={post.slug}
                category={post.category}
                readingTime={post.readingTime}
                publishedAt={post.publishedAt}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Premium CTA at bottom */}
      <CTASection
        title="Uygulamalarımızı Yakından Tanıyın"
        description="Blog yazılarımızda bahsettiğimiz tüm medikal cilt bakımı, bölgesel zayıflama ve altın iğne uygulamaları için Isparta merkezdeki kliniğimizde ücretsiz ön değerlendirme yaptırabilirsiniz."
      />
    </>
  );
}
