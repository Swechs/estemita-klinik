export const clinicConfig = {
  name: "Estemita Klinik",
  tagline: "Isparta'da Profesyonel Cilt Bakımı ve Medikal Estetik",
  city: "Isparta",
  address:
    "Fatih Mahallesi 156. Cadde No:14 KOÇ İŞ MERKEZİ K:2 D:4, Isparta 32200",
  streetAddress:
    "Fatih Mahallesi 156. Cadde No:14 KOÇ İŞ MERKEZİ K:2 D:4",
  postalCode: "32200",
  phoneDisplay: "0246 260 28 28",
  phoneHref: "tel:+902462602828",
  whatsappDisplay: "0530 728 00 32",
  whatsappNumber: "905307280032",
  whatsappHref: "https://wa.me/905307280032",
  googleMapsUrl: "https://share.google/bThYDxbXRCEGBuLDV",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3132.5!2d30.2833!3d37.7667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzAwLjAiTiAzMMKwMTcnMDAuMCJF!5e0!3m2!1str!2str!4v1",
  siteUrl: "https://estemitaklinik.com",
  workingHours:
    "Haftanın 6 günü randevu ile hizmet verilmektedir.",
  workingHoursDetail: [
    { day: "Pazartesi - Cumartesi", hours: "09:00 - 19:00" },
    { day: "Pazar", hours: "Kapalı" },
  ],
  defaultWhatsappMessage:
    "Merhaba, Estemita Klinik hakkında bilgi almak ve randevu oluşturmak istiyorum.",
  instagram: "https://www.instagram.com/estemitaklinik/",
  geo: { lat: 37.7667, lng: 30.2833 },
  schemaType: ["BeautySalon", "HealthAndBeautyBusiness"] as const,
} as const;

export type ClinicConfig = typeof clinicConfig;
