import Link from "next/link";

interface BlogCardProps {
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  readingTime: string;
  publishedAt: string;
}

export function BlogCard({
  title,
  excerpt,
  slug,
  category,
  readingTime,
  publishedAt,
}: BlogCardProps) {
  const formattedDate = new Date(publishedAt).toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`/blog/${slug}`}
      className="group block rounded-2xl bg-white border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1"
    >
      <div className="p-6 sm:p-8">
        {/* Category badge */}
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wide mb-4">
          {category}
        </span>

        <h3 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3 line-clamp-2 transition-colors duration-300 group-hover:text-primary">
          {title}
        </h3>

        <p className="text-luxury-gray leading-relaxed mb-5 line-clamp-3">
          {excerpt}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-3 text-sm text-luxury-gray/70">
          <time dateTime={publishedAt}>{formattedDate}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime}</span>
        </div>
      </div>
    </Link>
  );
}

