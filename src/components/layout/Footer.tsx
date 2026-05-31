import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Clock,
} from "lucide-react";
import { clinicConfig } from "@/lib/site-config";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const serviceLinks = [
  { name: "Cilt Bakımı", href: "/hizmetler/cilt-bakimi" },
  { name: "Lazer Epilasyon", href: "/hizmetler/lazer-epilasyon" },
  { name: "BodyFX", href: "/hizmetler/bodyfx" },
  { name: "Dermapen", href: "/hizmetler/dermapen" },
  { name: "Altın İğne", href: "/hizmetler/altin-igne" },
];

const corporateLinks = [
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "Blog", href: "/blog" },
  { name: "İletişim", href: "/iletisim" },
  { name: "KVKK", href: "/kvkk" },
  { name: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
  { name: "Çerez Politikası", href: "/cerez-politikasi" },
];

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-charcoal text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-2xl font-bold text-white">
                Estemita{" "}
                <span className="text-primary">Klinik</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              {clinicConfig.city}&apos;da profesyonel cilt bakımı ve medikal
              estetik hizmetleri sunan premium güzellik kliniği. Uzman kadromuzla
              doğal güzelliğinizi ön plana çıkarıyoruz.
            </p>
          </div>

          {/* Hizmetler column */}
          <div>
            <h3 className="font-serif text-white font-semibold mb-4 text-lg">
              Hizmetler
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors duration-200 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal column */}
          <div>
            <h3 className="font-serif text-white font-semibold mb-4 text-lg">
              Kurumsal
            </h3>
            <ul className="space-y-2.5">
              {corporateLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors duration-200 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim column */}
          <div>
            <h3 className="font-serif text-white font-semibold mb-4 text-lg">
              İletişim
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-2.5 text-sm">
                <MapPin className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400">{clinicConfig.address}</span>
              </li>
              <li>
                <a
                  href={clinicConfig.phoneHref}
                  className="flex gap-2.5 text-sm text-gray-400 transition-colors hover:text-primary"
                >
                  <Phone className="size-4 text-primary shrink-0 mt-0.5" />
                  {clinicConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 text-sm text-gray-400 transition-colors hover:text-whatsapp"
                >
                  <MessageCircle className="size-4 text-whatsapp shrink-0 mt-0.5" />
                  {clinicConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={clinicConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 text-sm text-gray-400 transition-colors hover:text-primary"
                >
                  <ExternalLink className="size-4 text-primary shrink-0 mt-0.5" />
                  Google Haritalar
                </a>
              </li>
              <li className="flex gap-2.5 text-sm">
                <Clock className="size-4 text-primary shrink-0 mt-0.5" />
                <div className="text-gray-400">
                  {clinicConfig.workingHoursDetail.map((wh, index) => (
                    <p key={index}>
                      {wh.day}: {wh.hours}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Disclaimer */}
          <p className="text-xs text-gray-500 text-center mb-4 max-w-3xl mx-auto leading-relaxed">
            Uygulama sonuçları kişiden kişiye değişebilir. Detaylı bilgi için
            uzman değerlendirmesi önerilir.
          </p>

          {/* Copyright */}
          <p className="text-xs text-gray-500 text-center">
            © {currentYear} {clinicConfig.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}

