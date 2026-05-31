import Link from "next/link";
import {
  Sparkles,
  Zap,
  Activity,
  Crosshair,
  Target,
  Sun,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Zap,
  Activity,
  Crosshair,
  Target,
  Sun,
};

interface ServiceCardProps {
  title: string;
  description: string;
  slug: string;
  icon: string;
}

export function ServiceCard({
  title,
  description,
  slug,
  icon,
}: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Sparkles;

  return (
    <Link
      href={`/hizmetler/${slug}`}
      className="group block rounded-2xl bg-white border border-gray-100 p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1"
    >
      <div className="mb-5 inline-flex items-center justify-center size-14 rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        <Icon className="size-7" />
      </div>

      <h3 className="font-serif text-xl font-semibold text-luxury-charcoal mb-3 transition-colors duration-300 group-hover:text-primary">
        {title}
      </h3>

      <p className="text-luxury-gray leading-relaxed mb-4">
        {description}
      </p>

      <span className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 translate-x-[-8px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Detaylı Bilgi →
      </span>
    </Link>
  );
}

