"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import { clinicConfig } from "@/lib/site-config";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";

const services = [
  { name: "Cilt Bakımı", slug: "cilt-bakimi" },
  { name: "Lazer Epilasyon", slug: "lazer-epilasyon" },
  { name: "BodyFX", slug: "bodyfx" },
  { name: "Dermapen", slug: "dermapen" },
  { name: "Altın İğne", slug: "altin-igne" },
];

const navLinks = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Hizmetler", href: "/hizmetler", hasDropdown: true },
  { label: "Blog", href: "/blog" },
  { label: "İletişim", href: "/iletisim" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  const whatsappUrl = getWhatsAppUrl({ message: whatsappMessages.default });

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-white/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="font-serif text-xl md:text-2xl font-bold text-luxury-charcoal">
              Estemita{" "}
              <span className="text-primary">Klinik</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.href} className="relative group">
                {link.hasDropdown ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      onMouseEnter={() => setServicesOpen(true)}
                      className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isActive(link.href)
                          ? "text-primary bg-primary/5"
                          : "text-luxury-charcoal hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className="size-4" />
                    </button>

                    {/* Dropdown */}
                    <div
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      className={`absolute top-full left-0 mt-1 w-56 rounded-xl bg-white border border-gray-100 shadow-xl py-2 transition-all duration-200 ${
                        servicesOpen
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      }`}
                    >
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/hizmetler/${service.slug}`}
                          className={`block px-4 py-2.5 text-sm transition-colors duration-150 ${
                            pathname === `/hizmetler/${service.slug}`
                              ? "text-primary bg-primary/5 font-medium"
                              : "text-luxury-charcoal hover:text-primary hover:bg-primary/5"
                          }`}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive(link.href)
                        ? "text-primary bg-primary/5"
                        : "text-luxury-charcoal hover:text-primary hover:bg-primary/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA + Mobile burger */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-light px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
            >
              <MessageCircle className="size-4" />
              <span className="hidden md:inline">Randevu Al</span>
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-luxury-charcoal hover:bg-primary/5 transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            >
              {mobileOpen ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-16 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-in Panel */}
      <div
        className={`fixed top-16 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col h-full overflow-y-auto p-6">
          <div className="space-y-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.href}>
                  <button
                    type="button"
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                      isActive(link.href)
                        ? "text-primary bg-primary/5"
                        : "text-luxury-charcoal hover:text-primary hover:bg-primary/5"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`size-5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`ml-4 mt-1 space-y-0.5 overflow-hidden transition-all duration-300 ${
                      servicesOpen
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/hizmetler/${service.slug}`}
                        className={`block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                          pathname === `/hizmetler/${service.slug}`
                            ? "text-primary bg-primary/5 font-medium"
                            : "text-luxury-gray hover:text-primary hover:bg-primary/5"
                        }`}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-primary bg-primary/5"
                      : "text-luxury-charcoal hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Mobile CTA */}
          <div className="mt-auto pt-6 border-t border-gray-100">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-full bg-gradient-to-r from-primary to-primary-light px-6 py-3 text-base font-medium text-white transition-all duration-300 hover:shadow-lg"
            >
              <MessageCircle className="size-5" />
              Randevu Al
            </a>

            <a
              href={clinicConfig.phoneHref}
              className="flex items-center justify-center gap-2 mt-3 w-full rounded-full border-2 border-primary px-6 py-3 text-base font-medium text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              {clinicConfig.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

