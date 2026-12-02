import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Flame, MapPin, Phone, Truck } from "lucide-react";

import { FACEBOOK_URL, wyjazdy } from "@/data/wyjazdy";

export const Route = createFileRoute("/wyjazdy")({
  head: () => ({
    meta: [
      { title: "Wyjazdy – OSP Skowronno Górne" },
      {
        name: "description",
        content: "Ostatnie wyjazdy do zdarzeń Ochotniczej Straży Pożarnej w Skowronnie Górnym.",
      },
      { property: "og:title", content: "Wyjazdy – OSP Skowronno Górne" },
      {
        property: "og:description",
        content: "Ostatnie wyjazdy do zdarzeń Ochotniczej Straży Pożarnej w Skowronnie Górnym.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Wyjazdy,
});

// Daty trzymamy jako RRRR-MM-DD i formatujemy w UTC, żeby serwer i przeglądarka
// pokazywały ten sam dzień niezależnie od strefy czasowej.
const dzien = new Intl.DateTimeFormat("pl-PL", { day: "numeric", timeZone: "UTC" });
const miesiacRok = new Intl.DateTimeFormat("pl-PL", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// Ile ostatnich wyjazdów pokazać na stronie.
const ILE_POKAZAC = 10;

const ostatnie = [...wyjazdy]
  .sort((a, b) => `${b.data} ${b.godzina}`.localeCompare(`${a.data} ${a.godzina}`))
  .slice(0, ILE_POKAZAC);

function Wyjazdy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-hero text-primary-foreground">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-2 font-display text-xl tracking-wide">
            <Flame className="h-6 w-6 text-accent" /> OSP SKOWRONNO GÓRNE
          </Link>
          <div className="hidden gap-8 text-sm font-semibold uppercase tracking-wider text-primary-foreground/80 md:flex">
            <Link to="/" hash="o-nas" className="hover:text-accent">O nas</Link>
            <Link to="/" hash="dzialania" className="hover:text-accent">Działania</Link>
            <Link to="/wyjazdy" className="text-accent">Wyjazdy</Link>
            <Link to="/" hash="galeria" className="hover:text-accent">Galeria</Link>
            <Link to="/" hash="dolacz" className="hover:text-accent">Dołącz</Link>
            <Link to="/" hash="kontakt" className="hover:text-accent">Kontakt</Link>
          </div>
        </nav>
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-10">
          <h1 className="font-display text-6xl leading-[0.9] md:text-7xl">Wyjazdy</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/80">
            Ostatnie akcje, do których wyjeżdżali strażacy ze Skowronna Górnego.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        {ostatnie.length === 0 ? (
          <p className="text-muted-foreground">Na razie nie ma tu żadnych wyjazdów.</p>
        ) : (
          <ol className="space-y-8">
            {ostatnie.map((w) => {
              const d = new Date(`${w.data}T00:00:00Z`);
              return (
                <li
                  key={`${w.data}-${w.godzina}-${w.miejscowosc}`}
                  className="grid gap-4 border-l-4 border-accent bg-card py-6 pl-6 pr-6 shadow-sm sm:grid-cols-[7rem_1fr]"
                >
                  <time dateTime={w.data} className="text-primary">
                    <span className="block font-display text-6xl leading-none">{dzien.format(d)}</span>
                    <span className="mt-1 block text-sm font-semibold text-muted-foreground">
                      {miesiacRok.format(d)}
                    </span>
                  </time>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-3xl">{w.rodzaj}</h2>
                      {w.przyklad && (
                        <span className="rounded-full bg-secondary px-3 py-0.5 text-xs font-semibold text-muted-foreground">
                          Przykład – zmień w src/data/wyjazdy.ts
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-primary" /> {w.miejscowosc}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-primary" /> godz. {w.godzina}
                      </span>
                      {w.sily && (
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="h-4 w-4 text-primary" /> {w.sily}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 max-w-prose leading-relaxed">{w.opis}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {FACEBOOK_URL && (
          <p className="mt-12">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-md border-2 border-primary px-5 py-2.5 font-bold text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Więcej na naszym Facebooku
            </a>
          </p>
        )}
      </main>

      <footer className="bg-foreground py-10 text-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-sm">
          <div>
            <div className="font-display text-2xl">OSP Skowronno Górne</div>
            <div className="mt-1 opacity-70">Skowronno Górne 16A, 28-400 Pińczów</div>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-accent" /> W nagłych wypadkach: 112 / 998
          </div>
        </div>
      </footer>
    </div>
  );
}