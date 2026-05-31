import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Clock,
} from "lucide-react";
import { clinicConfig } from "@/lib/site-config";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function ContactCard() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light p-6">
        <h3 className="font-serif text-xl font-bold text-white">
          {clinicConfig.name}
        </h3>
        <p className="text-white/80 text-sm mt-1">
          İletişim Bilgileri
        </p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        {/* Address */}
        <div className="flex gap-3">
          <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-luxury-charcoal mb-0.5">
              Adres
            </p>
            <p className="text-sm text-luxury-gray leading-relaxed">
              {clinicConfig.address}
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex gap-3">
          <Phone className="size-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-luxury-charcoal mb-0.5">
              Telefon
            </p>
            <a
              href={clinicConfig.phoneHref}
              className="text-sm text-luxury-gray hover:text-primary transition-colors duration-200"
            >
              {clinicConfig.phoneDisplay}
            </a>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="flex gap-3">
          <MessageCircle className="size-5 text-whatsapp shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-luxury-charcoal mb-0.5">
              WhatsApp
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-luxury-gray hover:text-whatsapp transition-colors duration-200"
            >
              {clinicConfig.whatsappDisplay}
            </a>
          </div>
        </div>

        {/* Working Hours */}
        <div className="flex gap-3">
          <Clock className="size-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-luxury-charcoal mb-0.5">
              Çalışma Saatleri
            </p>
            <div className="text-sm text-luxury-gray space-y-1">
              {clinicConfig.workingHoursDetail.map((wh, index) => (
                <p key={index}>
                  <span className="font-medium">{wh.day}:</span> {wh.hours}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Google Maps Button */}
        <a
          href={clinicConfig.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-xl bg-luxury-cream border border-primary/10 px-4 py-3 text-sm font-medium text-luxury-charcoal transition-all duration-300 hover:bg-primary/10 hover:border-primary/20"
        >
          <ExternalLink className="size-4 text-primary" />
          Google Haritalar&apos;da Aç
        </a>
      </div>
    </div>
  );
}

