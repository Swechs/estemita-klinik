"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      <div
        className={`absolute bottom-full right-0 mb-3 whitespace-nowrap rounded-lg bg-luxury-charcoal px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-300 ${
          hovered
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-1"
        }`}
      >
        WhatsApp&apos;tan Yazın
        {/* Arrow */}
        <div className="absolute top-full right-5 border-4 border-transparent border-t-luxury-charcoal" />
      </div>

      {/* Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex items-center justify-center size-14 rounded-full bg-whatsapp text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        aria-label="WhatsApp ile iletişime geçin"
      >
        <MessageCircle className="size-7" />

        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-whatsapp animate-ping opacity-20" />
      </a>
    </div>
  );
}

