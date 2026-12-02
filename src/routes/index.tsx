import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Phone, MapPin, Users, Truck, HeartHandshake, Siren, Calendar } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OSP Skowronno Górne – Ochotnicza Straż Pożarna" },
      { name: "description", content: "Ochotnicza Straż Pożarna w Skowronnie Górnym, 28-400 Pińczów. Ratujemy, gasimy, pomagamy." },
      { property: "og:title", content: "OSP Skowronno Górne" },
      { property: "og:description", content: "Ochotnicza Straż Pożarna w Skowronnie Górnym – Bogu na chwałę, ludziom na ratunek." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { n: "24/7", l: "Gotowość bojowa" },
  { n: "112", l: "Numer alarmowy" },
  { n: "100%", l: "Ochotnicy" },
];

const services = [
  { icon: Flame, t: "Gaszenie pożarów", d: "Pożary budynków, traw, lasów i pojazdów w gminie Pińczów i okolicy." },
  { icon: Siren, t: "Ratownictwo", d: "Wypadki drogowe, kwalifikowana pierwsza pomoc, zabezpieczanie miejsc zdarzeń." },
  { icon: Truck, t: "Zagrożenia lokalne", d: "Powalone drzewa, podtopienia, owady błonkoskrzydłe, skutki burz." },
  { icon: HeartHandshake, t: "Dla społeczności", d: "Pokazy dla dzieci, zabezpieczenie festynów, uroczystości i procesji." },
];

const OSP = "Ochotnicza Straż Pożarna w Skowronnie Górnym";
const photos = [
  { src: "/zdjecia/1.jpg", by: OSP },
  { src: "/zdjecia/2.jpg", by: "Michał Podlach" },
  { src: "/zdjecia/4.jpg", by: "OSP Skowronno Górne" },
  { src: "/zdjecia/5.jpg", by: "OSP Skowronno Górne" },
  { src: "/zdjecia/6.jpg", by: "OSP Skowronno Górne" },
  { src: "/zdjecia/3.jpg", by: OSP },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 font-display text-xl tracking-wide text-primary-foreground">
            <Flame className="h-6 w-6 text-accent" /> OSP SKOWRONNO GÓRNE
          </a>
          <div className="hidden gap-8 text-sm font-semibold uppercase tracking-wider text-primary-foreground/80 md:flex">
            <a href="#o-nas" className="hover:text-accent">O nas</a>
            <a href="#dzialania" className="hover:text-accent">Działania</a>
            <Link to="/wyjazdy" className="hover:text-accent">Wyjazdy</Link>
            <a href="#galeria" className="hover:text-accent">Galeria</a>
            <a href="#dolacz" className="hover:text-accent">Dołącz</a>
            <a href="#kontakt" className="hover:text-accent">Kontakt</a>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-hero pb-28 pt-40 text-primary-foreground">
        <img src="/zdjecia/3.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em]">
            <MapPin className="h-3.5 w-3.5" /> Skowronno Górne · 28-400 Pińczów
          </p>
          <h1 className="font-display text-6xl leading-[0.9] md:text-8xl">
            Bogu na chwałę,<br /><span className="text-accent">ludziom na ratunek.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">
            Jesteśmy Ochotniczą Strażą Pożarną ze Skowronna Górnego. Sąsiedzi, którzy o każdej porze dnia i nocy ruszają z pomocą.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="tel:112" className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-bold text-accent-foreground shadow-glow transition hover:scale-105">
              <Phone className="h-5 w-5" /> Alarm: 112
            </a>
            <a href="#dolacz" className="inline-flex items-center gap-2 rounded-md border-2 border-primary-foreground/40 px-6 py-3 font-bold hover:bg-primary-foreground/10">
              Zostań strażakiem
            </a>
          </div>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-8">
            {stats.map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-accent md:text-5xl">{s.n}</div>
                <div className="text-sm uppercase tracking-wider text-primary-foreground/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="o-nas" className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl text-primary">O nas</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            OSP Skowronno Górne to jednostka działająca na rzecz mieszkańców naszej wsi i całej gminy Pińczów. Łączy nas pasja,
            odpowiedzialność i tradycja przekazywana z pokolenia na pokolenie.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Remiza to nie tylko garaż dla wozu – to serce lokalnej społeczności, miejsce spotkań, szkoleń i wspólnych uroczystości.
          </p>
        </div>
        <div className="overflow-hidden rounded-xl border-4 border-primary shadow-xl">
          <iframe
            title="Mapa – OSP Skowronno Górne"
            src="https://maps.google.com/maps?q=OSP%20Skowronno%20G%C3%B3rne%2028-400%20Pi%C5%84cz%C3%B3w&z=15&output=embed"
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
      </section>

      <section id="dzialania" className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-5xl text-primary">Czym się zajmujemy</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, t, d }) => (
              <div key={t} className="group rounded-xl border-b-4 border-accent bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 inline-flex rounded-lg bg-primary p-3 text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-5xl text-primary">Galeria</h2>
        <p className="mt-2 text-muted-foreground">Zdjęcia z naszej wizytówki w Google Maps.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {photos.map((ph, i) => (
            <figure key={ph.src} className={`group relative overflow-hidden rounded-xl ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
              <img src={ph.src} alt="OSP Skowronno Górne" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-3 text-xs text-background opacity-0 transition group-hover:opacity-100">
                Fot. {ph.by} · Google Maps
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="dolacz" className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative overflow-hidden rounded-2xl bg-hero p-10 text-primary-foreground md:p-16">
          <Users className="absolute -bottom-6 -right-6 h-48 w-48 text-primary-foreground/10" />
          <h2 className="font-display text-5xl">Dołącz do nas!</h2>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/80">
            Szukamy nowych druhów i druhen – również do Młodzieżowej Drużyny Pożarniczej. Nie musisz mieć doświadczenia, nauczymy Cię wszystkiego.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm font-semibold"><Calendar className="h-4 w-4 text-accent" /> Zbiórki w remizie – zapytaj druhów o terminy.</div>
        </div>
      </section>

      <footer id="kontakt" className="bg-foreground py-14 text-background">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          <div>
            <div className="font-display text-2xl">OSP Skowronno Górne</div>
            <p className="mt-2 text-sm opacity-70">Ochotnicza Straż Pożarna</p>
          </div>
          <div className="text-sm">
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> Skowronno Górne 16A, 28-400 Pińczów</div>
            <div className="mt-2 flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> W nagłych wypadkach: 112 / 998</div>
          </div>
          <a className="text-sm font-semibold text-accent hover:underline" target="_blank" rel="noreferrer"
            href="https://www.google.com/maps/search/?api=1&query=OSP+Skowronno+G%C3%B3rne+28-400+Pi%C5%84cz%C3%B3w">
            Zobacz nas w Google Maps →
          </a>
        </div>
      </footer>
    </div>
  );
}
