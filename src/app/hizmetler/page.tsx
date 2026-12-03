import { Bread, ContactBand, Kicker, ServiceGrid } from "@/components/Site";
import { pageMeta } from "@/lib/schema";
export const metadata = pageMeta(
  "/hizmetler",
  "Isparta’da bakım hizmetleri | Estemita Klinik",
  "Cilt, epilasyon ve vücut bakımı başlıklarında Estemita’nın beş hizmetini inceleyin. Her uygulamanın kapsamını, görüşme sorularını ve ilgili rehberi bulun.",
);
export default function Services() {
  return (
    <>
      <div className="sub-hero">
        <div className="wrap">
          <Bread items={[{ name: "Hizmetler", path: "/hizmetler" }]} />
          <Kicker>Isparta · Uygulamalar</Kicker>
          <h1>
            Bakım <em>hizmetleri.</em>
          </h1>
          <p>
            İlgilendiğiniz alanı seçin. Her hizmette uygulamanın kapsamını, ilk
            görüşmede sorabileceklerinizi ve ilgili bakım rehberini
            bulabilirsiniz.
          </p>
        </div>
      </div>
      <section className="wrap section catalog-page">
        <h2 className="sr">Hizmetleri kategoriye göre inceleyin</h2>
        <ServiceGrid id="katalog" />
      </section>
      <ContactBand />
    </>
  );
}
