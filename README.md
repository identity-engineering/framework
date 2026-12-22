# Identity Engineering

**Agenten dürfen für dich handeln, aber nie du werden.**

Identity Engineering ist ein offenes philosophisches Projekt. Es fragt, was bei uns bleiben muss, wenn Intelligenz im Überfluss verfügbar wird und Agenten in unserem Namen handeln.

Website: [identity-engineering.org](https://identity-engineering.org)

## Die vier Grundfragen

1. **Wer handelt eigentlich?** Ein Account ist keine Identität. Zu jeder Handlung eines Agenten gehören ein Auftraggeber, ein begrenztes Mandat und eine doppelte Zuordnung.
2. **Wer bestimmt, wie viel eine Identität wiegt?** Niemand für sich selbst. Vertrauen wird von außen zugeschrieben und braucht überprüfbare Quellen.
3. **Was bedeutet Eigentum an einer Identität?** Abgestufte Zuständigkeit. Erschaffen begründet Herkunft und eine erste Vereinbarung, aber keinen Besitz.
4. **Kann eine Identität wachsen und dabei wiedererkennbar bleiben?** Ja, solange sie aus ihren eigenen Quellen reift und nicht beliebig überschrieben wird.

## Haltung

Wir denken nach First Principles und trennen geprüfte Grundsätze von geerbten Annahmen. Wir unterscheiden sichtbar zwischen Positionen, offenen Fragen und dem, was wir nicht behaupten. Das Projekt liefert keine mathematischen Beweise, keine Naturwissenschaft, keine empirische Validierung, kein fertiges Produkt und keinen Standardvorschlag.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `website/src/pages/` | Seiten der Website |
| `website/src/pages/blog/` | die vier Kern-Essays |
| `website/public/_redirects` | Weiterleitungen früherer Adressen |
| `content/` | Leitfaden für Texte |

## Lokal starten

Benötigt wird Node.js ab Version 22.12.

```bash
git clone https://github.com/identity-engineering/framework.git
cd framework/website
npm ci --legacy-peer-deps
npm run dev
```

Den fertigen Stand baut `npm run build` nach `website/dist`.

## Mitmachen

Einwände, Gegenfragen und Verbesserungen sind willkommen. Wie das geht, steht in [CONTRIBUTING.md](./CONTRIBUTING.md).

## Lizenz

Code steht unter der MIT-Lizenz, Texte und Essays stehen unter CC BY 4.0. Einzelheiten stehen in [LICENSE](./LICENSE).
