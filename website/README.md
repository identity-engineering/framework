# Website

Quelltext von [identity-engineering.org](https://identity-engineering.org). Statische Seiten mit [Astro](https://astro.build) und [Tailwind CSS](https://tailwindcss.com), ausgeliefert über Cloudflare Pages.

## Befehle

Alle Befehle laufen im Ordner `website`. Benötigt wird Node.js ab Version 22.12.

| Befehl | Wirkung |
| --- | --- |
| `npm ci --legacy-peer-deps` | installiert die festgelegten Abhängigkeiten |
| `npm run dev` | startet die lokale Entwicklungsumgebung |
| `npm run build` | baut die Website nach `dist/` |
| `npm run preview` | zeigt den gebauten Stand lokal an |

## Aufbau

- `src/pages/`: Seiten, jede Datei ergibt eine Adresse
- `src/layouts/`: Grundgerüst der Seiten und Rahmen der Essays
- `src/components/`: Header, Footer, Seitenkopf und Status-Label
- `src/lib/essays.ts`: Titel, Leitfragen und Einleitungen der Essays
- `src/styles/global.css`: Farben und Typografie
- `public/_redirects`: Weiterleitungen früherer Adressen
- `public/_routes.json` und `functions/`: Auslieferung der Dateien unter `/releases/ie-os/`

## Hinweis zu Astro

Inline-Tags wie `<a>` oder `<strong>` im Fließtext auf derselben Zeile halten wie die Wörter davor und danach. Sonst können Leerzeichen verloren gehen.

## Veröffentlichung

Ein Push auf `main`, der Dateien in `website/` ändert, löst über `.github/workflows/deploy-pages.yml` eine Veröffentlichung aus. Weiterleitungen aus `_redirects` greifen erst bei Cloudflare Pages, nicht in der lokalen Vorschau.
