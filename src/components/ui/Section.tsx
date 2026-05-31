type BackgroundVariant = "white" | "cream" | "rose";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: BackgroundVariant;
}

const backgroundStyles: Record<BackgroundVariant, string> = {
  white: "bg-white",
  cream: "bg-luxury-cream",
  rose: "bg-luxury-rose",
};

export function Section({
  children,
  className = "",
  id,
  background = "white",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${backgroundStyles[background]} ${className}`}
    >
      {children}
    </section>
  );
}

