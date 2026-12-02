# OSP Skowronno Górne

Strona internetowa Ochotniczej Straży Pożarnej w Skowronnie Górnym, 28-400 Pińczów.

Zbudowana w TanStack Start (React, Tailwind CSS v4, Vite).

## Uruchomienie lokalnie

```sh
npm install
npm run dev
```

Strona działa wtedy pod adresem http://localhost:3000.

## Budowanie

```sh
npm run build
```

## Zakładka „Wyjazdy”

Dane trzech ostatnich wyjazdów są w jednym pliku: `src/data/wyjazdy.ts`.
Wystarczy podmienić wpisy (data, godzina, rodzaj zdarzenia, miejscowość, opis).
Na stronie pokazują się zawsze 3 najnowsze wpisy. Adres strony na Facebooku
wpisujesz w stałej `FACEBOOK_URL` w tym samym pliku.
