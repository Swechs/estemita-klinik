"use client";

import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  id?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: never;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  target?: never;
  rel?: never;
  onClick?: () => void;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-primary to-primary-light text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]",
  secondary:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:scale-[1.02] active:scale-[0.98]",
  whatsapp:
    "bg-whatsapp text-white shadow-lg hover:shadow-xl hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]",
  ghost:
    "text-luxury-charcoal hover:text-primary hover:bg-primary/5 active:scale-[0.98]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  id,
  ...rest
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ("href" in rest && rest.href) {
    const isExternal =
      rest.href.startsWith("http") ||
      rest.href.startsWith("https") ||
      rest.href.startsWith("tel:") ||
      rest.href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a
          id={id}
          href={rest.href}
          target={rest.target}
          rel={rest.rel ?? (rest.target === "_blank" ? "noopener noreferrer" : undefined)}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link id={id} href={rest.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { onClick } = rest as ButtonAsButton;

  return (
    <button id={id} onClick={onClick} className={classes} type="button">
      {children}
    </button>
  );
}

