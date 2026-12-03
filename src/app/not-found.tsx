import { Kicker } from "@/components/Site";
export default function NotFound() {
  return (
    <section className="wrap section missing">
      <Kicker>404</Kicker>
      <h1>Sayfa bulunamadı.</h1>
      <p>
        Aradığınız hizmete kataloğumuzdan ulaşabilir veya ana sayfaya
        dönebilirsiniz.
      </p>
      <a className="button button-dark" href="/hizmetler">
        Hizmetleri incele
      </a>
      <a className="text-link" href="/">
        Ana sayfaya dön
      </a>
    </section>
  );
}
