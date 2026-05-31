"use client";

import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { clinicConfig } from "@/lib/site-config";

interface CTASectionProps {
  title: string;
  description: string;
  serviceName?: string;
  serviceSlug?: string;
}

export function CTASection({
  title,
  description,
  serviceSlug,
}: CTASectionProps) {
  const whatsappUrl = getWhatsAppUrl({
    message: serviceSlug ? whatsappMessages[serviceSlug] : whatsappMessages.default,
    source: "cta-section",
    medium: serviceSlug || "general",
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-luxury-charcoal via-luxury-charcoal to-luxury-gray py-16 md:py-24">
      {/* Subtle gold gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <Container>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            {title}
          </h2>
          <p className="text-lg text-gray-300 mb-10 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="whatsapp"
              size="lg"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-5" />
              WhatsApp ile Randevu
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href={clinicConfig.phoneHref}
              className="border-white/30 text-white hover:bg-white hover:text-luxury-charcoal"
            >
              <Phone className="size-5" />
              {clinicConfig.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

