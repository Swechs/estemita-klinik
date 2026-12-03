import {
  CalendarDays,
  MapPin,
  Phone,
  Clock3,
  Menu,
  X,
  Plus,
  MessageCircle,
  BookOpen,
} from "lucide-react";
import { clinicConfig as c } from "@/lib/site-config";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { SchemaMarkup } from "@/components/shared/SchemaMarkup";
import {
  services,
  type Question,
  type Service,
  type Source,
} from "@/data/services";
import type { Guide } from "@/data/blog";

const links = [
  ["Hizmetler", "/hizmetler"],
  ["Merkezimiz", "/hakkimizda"],
  ["Bakım rehberi", "/blog"],
  ["İletişim", "/iletisim"],
];
export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Estemita Klinik, ana sayfa">
      <span>estemita</span>
      <small>KLİNİK</small>
    </a>
  );
}
export function Book({
  topic,
  label = "Randevu al",
  pale = false,
}: {
  topic?: string;
  label?: string;
  pale?: boolean;
}) {
  return (
    <a
      className={"button " + (pale ? "button-pale" : "button-dark")}
      href={getWhatsAppUrl(topic)}
      data-action="whatsapp_click"
    >
      <CalendarDays size={17} aria-hidden="true" />
      {label}
    </a>
  );
}
export function Header() {
  return (
    <header className="mast">
      <div className="wrap mast-row">
        <Brand />
        <nav className="main-nav" aria-label="Ana menü">
          {links.map(([name, path]) => (
            <a key={path} href={path}>
              {name}
            </a>
          ))}
        </nav>
        <div className="mast-actions">
          <Book />
          <details className="nav-mobile">
            <summary aria-label="Gezinme menüsü">
              <Menu className="menu-icon" aria-hidden="true" />
              <X className="close-icon" aria-hidden="true" />
            </summary>
            <nav aria-label="Mobil ana menü">
              {links.map(([n, p]) => (
                <a key={p} href={p}>
                  {n}
                </a>
              ))}
              <a href={c.phoneHref} data-action="phone_click">
                {c.phoneDisplay}
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>
              Fatih Mahallesi, 156. Cadde No. 14
              <br />
              Koç İş Merkezi, Kat 2, Daire 4<br />
              Isparta Merkez
            </p>
          </div>
          <div>
            <strong>Hizmetler</strong>
            {services.map((s) => (
              <a key={s.slug} href={"/hizmetler/" + s.slug}>
                {s.title}
              </a>
            ))}
          </div>
          <div>
            <strong>Estemita Klinik</strong>
            {links.slice(1).map(([n, p]) => (
              <a key={p} href={p}>
                {n}
              </a>
            ))}
            <a href={c.instagram}>Instagram</a>
          </div>
          <div>
            <strong>Randevu ve ulaşım</strong>
            <a href={c.phoneHref} data-action="phone_click">
              {c.phoneDisplay}
            </a>
            <a href={getWhatsAppUrl()} data-action="whatsapp_click">
              WhatsApp · {c.whatsappDisplay}
            </a>
            <a href={c.googleMapsUrl} data-action="maps_click">
              Google Haritalar
            </a>
            <p>
              {c.hours}
              <br />
              Pazar kapalı
            </p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Estemita Klinik</span>
          <nav aria-label="Yasal bilgiler">
            <a href="/kvkk">KVKK</a>
            <a href="/gizlilik-politikasi">Gizlilik</a>
            <a href="/cerez-politikasi">Çerez politikası</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
export function Bread({ items }: { items: Crumb[] }) {
  const full = [{ name: "Ana sayfa", path: "/" }, ...items];
  return (
    <>
      <SchemaMarkup data={breadcrumbSchema(full)} />
      <nav className="crumb" aria-label="Sayfa yolu">
        <ol>
          {full.map((item, i) => (
            <li key={item.path}>
              {i === full.length - 1 ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <a href={item.path}>{item.name}</a>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="kicker">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}

export function Photo({
  kind,
  hero = false,
  alt,
}: {
  kind: "care" | "laser" | "lobby";
  hero?: boolean;
  alt: string;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`/bakim/${kind}-420.webp 420w, /bakim/${kind}-720.webp 720w, /bakim/${kind}-1024.webp 1024w`}
        sizes={
          hero
            ? "(max-width: 760px) 100vw, 52vw"
            : "(max-width: 600px) 100vw, (max-width: 980px) 50vw, 36vw"
        }
      />
      <img
        src={`/bakim/${kind}-720.webp`}
        alt={alt}
        width="720"
        height="720"
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
export const photoAlts = {
  care: "Cilt bakımını betimleyen temsili görsel",
  laser: "Lazer epilasyonu betimleyen temsili görsel",
  lobby: "Bakım merkezi iç mekânını betimleyen temsili görsel",
} as const;
export function Art({
  service,
  big = false,
}: {
  service: Service;
  big?: boolean;
}) {
  return (
    <div
      className={"art art-" + service.art + (big ? " art-big" : "")}
      aria-hidden="true"
    >
      {service.image ? (
        <Photo kind={service.image} alt="" hero={big} />
      ) : (
        <div className="art-lines">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}
export function FactStrip() {
  return (
    <div className="fact-strip">
      <div className="wrap facts-row">
        <a href="/iletisim">
          <MapPin />
          <span>
            <small>Merkezimiz</small>Fatih Mahallesi, Isparta
          </span>
        </a>
        <div>
          <Clock3 />
          <span>
            <small>Çalışma saatleri</small>Pzt–Cmt · 09.00–19.00
          </span>
        </div>
        <a href={c.phoneHref} data-action="phone_click">
          <Phone />
          <span>
            <small>Randevu hattı</small>
            {c.phoneDisplay}
          </span>
        </a>
      </div>
    </div>
  );
}
export function ServiceGrid({ id }: { id: string }) {
  return (
    <div className="catalog" data-catalog>
      <div
        className="filters"
        aria-label="Hizmet kategorileri"
        role="group"
        hidden
      >
        {["Tümü", "Cilt", "Epilasyon", "Vücut"].map((f, i) => (
          <button
            type="button"
            aria-pressed={i === 0}
            aria-controls={id}
            data-filter={f}
            key={f}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite" data-filter-status></p>
      <div id={id} className="service-grid">
        {services.map((s) => (
          <a
            className="service-card"
            href={"/hizmetler/" + s.slug}
            key={s.slug}
            data-category={s.category}
          >
            <Art service={s} />
            <div className="card-body">
              <span className="subtle-label">{s.category}</span>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <span className="card-link">Hizmeti incele</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <a className="guide-row" href={"/blog/" + guide.slug}>
      <span className="guide-tag">{guide.category}</span>
      <h3>{guide.title}</h3>
      <BookOpen size={20} aria-hidden="true" />
    </a>
  );
}
export function FAQs({ items }: { items: Question[] }) {
  return (
    <div className="faqs">
      {items.map((q) => (
        <details key={q.question}>
          <summary>
            {q.question}
            <Plus size={20} aria-hidden="true" />
          </summary>
          <p>{q.answer}</p>
        </details>
      ))}
    </div>
  );
}
export function SourceLink({ source }: { source: Source }) {
  return (
    <div className="source">
      <BookOpen size={18} aria-hidden="true" />
      <span>
        Kaynak <a href={source.url}>{source.name}</a>
      </span>
    </div>
  );
}
export function VisitCard({ topic }: { topic?: string }) {
  return (
    <aside className="visit-card">
      <span className="subtle-label">Isparta · Randevu</span>
      <h2>Birlikte planlayalım.</h2>
      <p>
        {topic
          ? topic + " hakkında bilgi ve uygun günler için ekibimize ulaşın."
          : "Size uygun günü ve saati WhatsApp üzerinden veya telefonla sorabilirsiniz."}
      </p>
      <Book topic={topic} pale label="WhatsApp’tan yaz" />
      <a className="quiet-contact" href={c.phoneHref} data-action="phone_click">
        <Phone size={16} aria-hidden="true" />
        {c.phoneDisplay}
      </a>
      <div className="visit-hours">
        {c.hours}
        <br />
        Pazar kapalı
      </div>
    </aside>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="wrap band-inner">
        <div>
          <Kicker>Isparta · Fatih Mahallesi</Kicker>
          <h2>Sizi bekliyoruz.</h2>
          <p>Koç İş Merkezi, Kat 2, Daire 4.</p>
        </div>
        <div className="band-links">
          <Book pale label="WhatsApp’tan randevu" />
          <a
            className="quiet-contact"
            href={c.googleMapsUrl}
            data-action="maps_click"
          >
            <MapPin size={17} aria-hidden="true" />
            Yol tarifi al
          </a>
        </div>
      </div>
    </section>
  );
}
export function ContactDetails() {
  return (
    <dl className="contact-details">
      {[
        {
          name: "Telefon",
          value: c.phoneDisplay,
          url: c.phoneHref,
          Icon: Phone,
          event: "phone_click",
        },
        {
          name: "WhatsApp",
          value: c.whatsappDisplay,
          url: getWhatsAppUrl(),
          Icon: MessageCircle,
          event: "whatsapp_click",
        },
        {
          name: "Adres",
          value: c.address,
          url: c.googleMapsUrl,
          Icon: MapPin,
          event: "maps_click",
        },
        {
          name: "Çalışma saatleri",
          value: c.hours + " · Pazar kapalı",
          url: "",
          Icon: Clock3,
          event: "",
        },
      ].map(({ name, value, url, Icon, event }) => (
        <div key={name}>
          <Icon size={21} aria-hidden="true" />
          <div>
            <dt>{name}</dt>
            <dd>
              {url ? (
                <a href={url} data-action={event}>
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
