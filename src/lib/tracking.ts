type TrackingEvent = {
  event: string;
  category?: string;
  label?: string;
  value?: number;
};

export function trackEvent({
  event,
  category,
  label,
  value,
}: TrackingEvent): void {
  // GA4 integration point
  if (typeof window !== "undefined" && "gtag" in window) {
    (window as any).gtag("event", event, {
      event_category: category,
      event_label: label,
      value,
    });
  }
  // Meta Pixel integration point
  if (typeof window !== "undefined" && "fbq" in window) {
    (window as any).fbq("trackCustom", event, {
      category,
      label,
      value,
    });
  }
}

export const TRACKING_EVENTS = {
  WHATSAPP_CLICK: "whatsapp_click",
  APPOINTMENT_CTA_CLICK: "appointment_cta_click",
  FLOATING_WHATSAPP_CLICK: "floating_whatsapp_click",
  SERVICE_PAGE_WHATSAPP_CLICK: "service_page_whatsapp_click",
  CONTACT_PAGE_WHATSAPP_CLICK: "contact_page_whatsapp_click",
  BLOG_CTA_WHATSAPP_CLICK: "blog_cta_whatsapp_click",
  PHONE_CLICK: "phone_click",
  MAPS_CLICK: "maps_click",
} as const;
