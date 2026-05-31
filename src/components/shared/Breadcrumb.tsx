import Link from "next/link";
import { Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-luxury-gray">
        {items.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5">
              {index > 0 && (
                <span className="text-gray-300" aria-hidden="true">
                  /
                </span>
              )}

              {isLast ? (
                <span
                  className="font-medium text-luxury-charcoal"
                  aria-current="page"
                >
                  {isFirst && (
                    <Home className="inline-block size-4 mr-1 -mt-0.5" />
                  )}
                  {item.label}
                </span>
              ) : item.href ? (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-primary"
                >
                  {isFirst && <Home className="size-4" />}
                  {item.label}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1">
                  {isFirst && <Home className="size-4" />}
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

