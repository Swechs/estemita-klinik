import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { GEOBox } from "@/components/shared/GEOBox";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import { BlogCard } from "@/components/shared/BlogCard";
import { CTASection } from "@/components/shared/CTASection";
import { services, getServiceBySlug } from "@/data/services";
import { getBlogBySlug, type BlogPost } from "@/data/blog";
import { clinicConfig } from "@/lib/site-config";
import {
  generateServiceSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from "@/lib/schema";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { ShieldCheck, Info, CalendarRange, Sparkles, AlertCircle } from "lucide-react";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${clinicConfig.siteUrl}/hizmetler/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${clinicConfig.siteUrl}/hizmetler/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hizmetlerimiz", href: "/hizmetler" },
    { label: service.title },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", url: clinicConfig.siteUrl },
    { name: "Hizmetlerimiz", url: `${clinicConfig.siteUrl}/hizmetler` },
    { name: service.title, url: `${clinicConfig.siteUrl}/hizmetler/${service.slug}` },
  ]);

  const serviceSchema = generateServiceSchema(
    service.title,
    service.shortDescription,
    `${clinicConfig.siteUrl}/hizmetler/${service.slug}`
  );

  const faqSchema = generateFAQSchema(service.faqs);

  const whatsappUrl = getWhatsAppUrl({
    message: whatsappMessages[service.slug] ?? clinicConfig.defaultWhatsappMessage,
    source: "service_page",
    medium: service.slug,
  });

  const geoBoxItems = [
    { label: "Uygulama Nedir?", content: service.sections.nedir },
    { label: "Kimler İçin Uygundur?", content: service.sections.kimlerIcin },
    { label: "Nasıl Uygulanır?", content: service.sections.nasilUygulanir },
    { label: "Tahmini Seans Sayısı", content: service.sections.seanslar },
    { label: "Sonuçlar", content: service.sections.sonuclar },
  ];

  // Retrieve related blog posts
  const relatedBlogs = service.relatedBlogSlugs
    .map((blogSlug) => getBlogBySlug(blogSlug))
    .filter((b): b is BlogPost => !!b);

  return (
    <>
      <SchemaMarkup data={breadcrumbSchema} />
      <SchemaMarkup data={serviceSchema} />
      <SchemaMarkup data={faqSchema} />

      {/* Header section with Breadcrumb */}
      <div className="bg-luxury-cream/40 border-b border-gray-100 py-6">
        <Container>
          <Breadcrumb items={breadcrumbItems} />
        </Container>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-luxury-nude/40 via-white to-luxury-rose/30 py-16 md:py-24 border-b border-gray-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 flex items-center gap-2">
                <Sparkles className="size-4" /> Isparta Estemita Klinik Uygulamaları
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-luxury-charcoal leading-tight mb-6">
                {service.title}
              </h1>
              <p className="text-lg text-luxury-gray leading-relaxed mb-8">
                {service.heroDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="whatsapp"
                  size="lg"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="service-hero-whatsapp"
                >
                  WhatsApp ile Bilgi Al &amp; Randevu
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  href="/iletisim"
                  id="service-hero-contact"
                >
                  Klinikle İletişime Geç
                </Button>
              </div>
            </div>

            {/* Quick Summary / GEOBox */}
            <div className="lg:col-span-5">
              <GEOBox
                title={`${service.title} Hakkında Hızlı Bilgiler`}
                items={geoBoxItems}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Detailed Content Sections */}
      <Section background="white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left/Main Column - In-depth Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* Premium Treatment Photo */}
              <div className="rounded-3xl overflow-hidden shadow-md aspect-[16/9] w-full bg-luxury-cream border border-primary/10">
                <img
                  src={
                    service.slug === "lazer-epilasyon"
                      ? "/images/laser_treatment.png"
                      : "/images/skincare_treatment.png"
                  }
                  alt={`${service.title} Uygulama Seansı`}
                  className="w-full h-full object-cover object-center hover:scale-[1.01] transition-transform duration-500"
                />
              </div>

              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-luxury-charcoal mb-4 flex items-center gap-3">
                  <Info className="size-6 text-primary shrink-0" />
                  Uygulama Öncesinde Nelere Dikkat Edilmelidir?
                </h2>
                <p className="text-luxury-gray leading-relaxed">
                  {service.sections.oncesiDikkat}
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-luxury-charcoal mb-4 flex items-center gap-3">
                  <ShieldCheck className="size-6 text-primary shrink-0" />
                  Uygulama Sonrasında Dikkat Edilmesi Gerekenler
                </h2>
                <p className="text-luxury-gray leading-relaxed">
                  {service.sections.sonrasiDikkat}
                </p>
              </div>

              <div className="border border-primary/20 rounded-2xl p-6 sm:p-8 bg-luxury-cream/30">
                <h3 className="font-serif text-lg font-semibold text-luxury-charcoal mb-3 flex items-center gap-2">
                  <AlertCircle className="size-5 text-primary shrink-0" />
                  Etik ve Tıbbi Uyarı
                </h3>
                <p className="text-sm text-luxury-gray leading-relaxed">
                  Estemita Klinik bünyesinde gerçekleştirilen uygulamaların sonuçları metabolizma hızı, cilt yapısı, yaş ve genetik faktörler doğrultusunda kişiden kişiye farklılık gösterebilmektedir. Kliniğimizde hiçbir estetik işlem için kesin sonuç garantisi veya yüzde yüz başarı vaadi sunulmaz. En sağlıklı seans planlaması için uzman değerlendirmesi yapılması esastır.
                </p>
              </div>
            </div>

            {/* Right Column - Side Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm">
                <h3 className="font-serif text-xl font-semibold text-luxury-charcoal mb-4 flex items-center gap-2">
                  <CalendarRange className="size-5 text-primary" /> Seans Planı
                </h3>
                <p className="text-sm text-luxury-gray leading-relaxed mb-4">
                  {service.sections.seanslar}
                </p>
                <p className="text-xs text-luxury-gray/70">
                  * Kesin seans sayısı ve seans aralığı, kliniğimizde yapılacak detaylı cilt analizinin ardından uzmanımız tarafından belirlenir.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Service-Specific FAQs */}
      <Section background="cream">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Sıkça Sorulan Sorular
              </p>
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal">
                {service.title} Hakkında Merak Edilenler
              </h2>
            </div>
            <FAQAccordion items={service.faqs} />
          </div>
        </Container>
      </Section>

      {/* Related Blog Posts */}
      {relatedBlogs.length > 0 && (
        <Section background="white">
          <Container>
            <div className="text-center mb-12">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Bilgi Köşesi
              </p>
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">
                İlgili Yazılar ve İpuçları
              </h2>
              <p className="text-luxury-gray max-w-2xl mx-auto">
                {service.title} uygulaması öncesinde ve sonrasında işinize yarayacak, bakım rutininizi zenginleştirecek rehber yazılarımız.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedBlogs.map((post) => (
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
      )}

      {/* Bottom CTA */}
      <CTASection
        title={`${service.title} ile Işıltınızı Ortaya Çıkarın`}
        description={`Kişiselleştirilmiş seans planınız, cilt analiziniz ve size özel ${service.title} protokolü hakkında detaylı bilgi ve randevu için hemen WhatsApp hattımızdan bize yazın.`}
        serviceSlug={service.slug}
      />
    </>
  );
}
