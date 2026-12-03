import { clinicConfig } from "@/lib/site-config";

export function getWhatsAppUrl(topic?: string) {
  const message = topic
    ? `Merhaba, Estemita Klinik’te ${topic} hakkında bilgi ve ilk görüşme için uygun saatleri öğrenebilir miyim?`
    : clinicConfig.defaultWhatsappMessage;
  return `https://wa.me/${clinicConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
