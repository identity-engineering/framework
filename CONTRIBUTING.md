# Mitmachen bei Identity Engineering

Am meisten helfen uns gute Einwände. Wer zeigt, wo eine Position nicht trägt, bringt das Projekt weiter.

## Einwände und Fragen

Eröffne ein [Issue auf GitHub](https://github.com/identity-engineering/framework/issues) und nenne:

- die Seite oder den Satz, um den es geht
- deinen Einwand oder deine Frage
- wenn möglich ein Beispiel, an dem der Unterschied sichtbar wird

Sicherheitslücken bitte nicht öffentlich melden. Der Weg dafür steht in [SECURITY.md](./.github/SECURITY.md).

## Texte ändern

Der Leitfaden für Sprache und Stil steht in [content/README.md](./content/README.md). Kleine Korrekturen kannst du direkt als Pull Request schicken. Bei neuen Positionen oder Essays bitte zuerst ein Issue eröffnen, damit wir über den Gedanken sprechen können, bevor jemand viel Arbeit hineinsteckt.

## Code ändern

```bash
git clone https://github.com/identity-engineering/framework.git
cd framework
git switch -c mein-vorschlag
cd website
npm ci --legacy-peer-deps
npm run dev
```

Vor dem Pull Request muss `npm run build` im Ordner `website` ohne Fehler durchlaufen. Die Website kommt ohne Frontend-Framework und ohne Animationsbibliotheken aus, und so soll es bleiben. Weitere Hinweise stehen in [website/README.md](./website/README.md).

## Umgang

Wir gehen respektvoll miteinander um und streiten über Argumente, nicht über Personen.

## Lizenz deiner Beiträge

Mit einem Beitrag erklärst du dich einverstanden, dass Code unter der MIT-Lizenz und Texte unter CC BY 4.0 veröffentlicht werden. Siehe [LICENSE](./LICENSE).
