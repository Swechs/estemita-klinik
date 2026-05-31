import { clinicConfig } from "@/lib/site-config";

interface WhatsAppOptions {
  message?: string;
  source?: string;
  medium?: string;
  campaign?: string;
}

export function getWhatsAppUrl(options: WhatsAppOptions = {}): string {
  const {
    message = clinicConfig.defaultWhatsappMessage,
    source,
    medium,
    campaign,
  } = options;
  const params = new URLSearchParams();
  if (source) params.set("utm_source", source);
  if (medium) params.set("utm_medium", medium);
  if (campaign) params.set("utm_campaign", campaign);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${clinicConfig.whatsappNumber}?text=${encodedMessage}`;
}

export const whatsappMessages: Record<string, string> = {
  default: clinicConfig.defaultWhatsappMessage,
  "cilt-bakimi":
    "Merhaba, Estemita Klinik'te cilt bakımı hakkında bilgi almak ve randevu oluşturmak istiyorum.",
  "lazer-epilasyon":
    "Merhaba, Estemita Klinik'te lazer epilasyon hakkında bilgi almak ve randevu oluşturmak istiyorum.",
  bodyfx:
    "Merhaba, Estemita Klinik'te BodyFX uygulaması hakkında bilgi almak ve randevu oluşturmak istiyorum.",
  dermapen:
    "Merhaba, Estemita Klinik'te Dermapen uygulaması hakkında bilgi almak ve randevu oluşturmak istiyorum.",
  "altin-igne":
    "Merhaba, Estemita Klinik'te altın iğne uygulaması hakkında bilgi almak ve randevu oluşturmak istiyorum.",
};
