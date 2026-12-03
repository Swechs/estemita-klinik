export const clinicConfig = {
  name: "Estemita Klinik",
  city: "Isparta",
  siteUrl: "https://estemita.com",
  streetAddress:
    "Fatih Mahallesi, 156. Cadde No. 14, Koç İş Merkezi, Kat 2, Daire 4",
  address:
    "Fatih Mahallesi, 156. Cadde No. 14, Koç İş Merkezi, Kat 2, Daire 4, 32200 Isparta",
  postalCode: "32200",
  phoneDisplay: "0246 260 28 28",
  phoneHref: "tel:+902462602828",
  whatsappDisplay: "0530 728 00 32",
  whatsappNumber: "905307280032",
  googleMapsUrl: "https://share.google/bThYDxbXRCEGBuLDV",
  instagram: "https://www.instagram.com/estemitaklinik/",
  hours: "Pazartesi–Cumartesi 09.00–19.00",
  defaultWhatsappMessage:
    "Merhaba, Estemita Klinik’te ilk görüşme için uygun gün ve saatleri öğrenebilir miyim?",
} as const;

export const preview =
  process.env.ESTEMITA_PREVIEW === "1" || process.env.VERCEL_ENV === "preview";
export const revisionDate = "2026-12-03";
export const policyPaths = [
  "/kvkk",
  "/gizlilik-politikasi",
  "/cerez-politikasi",
] as const;
