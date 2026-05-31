interface GEOBoxItem {
  label: string;
  content: string;
}

interface GEOBoxProps {
  title: string;
  items: GEOBoxItem[];
}

export function GEOBox({ title, items }: GEOBoxProps) {
  return (
    <div className="rounded-2xl bg-luxury-cream border border-primary/10 overflow-hidden">
      <div className="border-l-4 border-primary p-6 sm:p-8">
        <h3 className="font-serif text-xl font-semibold text-luxury-charcoal mb-6">
          {title}
        </h3>
        <dl className="space-y-4">
          {items.map((item, index) => (
            <div key={index}>
              <dt className="text-sm font-semibold text-primary uppercase tracking-wide mb-1">
                {item.label}
              </dt>
              <dd className="text-luxury-gray leading-relaxed">
                {item.content}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

