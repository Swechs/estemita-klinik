import { Bread, Kicker, ContactDetails, Book, FAQs } from "@/components/Site";
import { visitQuestions } from "@/data/faqs";
import { clinicConfig as c } from "@/lib/site-config";
import { pageMeta } from "@/lib/schema";
import { MapPin } from "lucide-react";
export const metadata = pageMeta(
  "/iletisim",
  "Isparta iletişim, adres ve randevu | Estemita Klinik",
  "Estemita Klinik Isparta’nın adresi, çalışma saatleri, 0246 260 28 28 randevu hattı, 0530 728 00 32 WhatsApp hattı ve Google Haritalar yol tarifi.",
);
export default function Contact() {
  return (
    <>
      <div className="sub-hero">
        <div className="wrap">
          <Bread items={[{ name: "İletişim", path: "/iletisim" }]} />
          <Kicker>Isparta Merkez</Kicker>
          <h1>
            Randevu ve <em>ulaşım.</em>
          </h1>
          <p>
            İlgilendiğiniz hizmeti ve gelmek istediğiniz günü bize yazın.
            Randevunuz, ekibimizle gün ve saat üzerinde anlaştığınızda
            kesinleşir.
          </p>
        </div>
      </div>
      <div className="wrap content-grid">
        <section>
          <h2>Merkez bilgileri</h2>
          <ContactDetails />
        </section>
        <aside className="visit-card directions">
          <MapPin size={30} aria-hidden="true" />
          <h2>Koç İş Merkezi</h2>
          <p>
            156. Cadde üzerindeki iş merkezine ulaştığınızda ikinci kata çıkın.
            Bizi 4 numaralı dairede bulabilirsiniz.
          </p>
          <a
            className="button button-pale"
            href={c.googleMapsUrl}
            data-action="maps_click"
          >
            Google Haritalar’da aç
          </a>
          <a
            className="quiet-contact"
            href={c.googleMapsUrl}
            data-action="maps_click"
          >
            İşletme profilini ve yorumları gör
          </a>
        </aside>
      </div>
      <section className="faq-block">
        <div className="wrap split-section">
          <div>
            <Kicker>İlk ziyaret</Kicker>
            <h2>Gelmeden önce.</h2>
            <Book label="WhatsApp’tan yaz" />
          </div>
          <FAQs items={visitQuestions} />
        </div>
      </section>
    </>
  );
}
