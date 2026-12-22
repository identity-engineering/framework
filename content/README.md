# Leitfaden für Texte

Die veröffentlichten Texte liegen als Seiten unter `website/src/pages/`, die Essays unter `website/src/pages/blog/`. Dieser Ordner enthält nur den Leitfaden dazu.

## Gedanken

- Bei Grundprinzipien beginnen. Jeder Satz braucht einen Grund, der ohne geliehenes Bild auskommt.
- Vergleiche dürfen etwas veranschaulichen, aber nichts begründen.
- Philosophinnen und Philosophen sind Gesprächspartner. Ihr Name ersetzt kein Argument.
- Den stärksten bekannten Einwand nennen.

## Anspruch kennzeichnen

Jeder Essay macht sichtbar, welchen Anspruch er erhebt:

- **Position:** Das vertreten wir und begründen es.
- **Offene Frage:** Das wissen wir nicht.
- **Nicht behauptet:** Das könnte man aus dem Text herauslesen, wir sagen es aber nicht.

## Sprache

- Deutsch, ruhig und genau. Eingeführte Fachbegriffe wie Agent, Delegation oder Principal sind erlaubt.
- Projektstimme: „wir“ oder „Identity Engineering“.
- Keine langen Gedankenstriche (Unicode U+2013 und U+2014). Komma, Punkt, Doppelpunkt oder Semikolon genügen.
- Keine Werbung und keine Aufforderung, etwas zu kaufen oder zu abonnieren.
- Keine Tatsachen über Anbieter oder Produkte ohne Quelle.

## Neuer Essay

1. Titel, Leitfrage und Einleitung in `website/src/lib/essays.ts` eintragen.
2. Den Text unter `website/src/pages/blog/` mit demselben Slug als Dateinamen anlegen.
3. Bestehende Slugs nicht ändern, damit alte Links gültig bleiben.
