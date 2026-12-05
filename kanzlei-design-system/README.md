# Kanzlei Design System: Übergabe an Cursor

Familie „Beratung und Verwaltung“ (Steuerberater, Anwälte, Hausverwaltung, Makler, Bestatter).
Quelle: Design System „Vorschau Kanzlei“ in Claude.

## Was in diesem Ordner liegt

| Datei | Wofür |
| --- | --- |
| `tokens.css` | Alle Farben, Abstände, Radien als CSS-Variablen. Gilt nur innerhalb von `.kanzlei`. Themes per `data-theme`: `kanzleirot`, `navy`, `messing`. |
| `tailwind-theme.css` | Tailwind-v4-Mapping, ergibt Klassen wie `bg-kz-accent`, `text-kz-ink-700`, `border-kz-line`. |
| `kanzlei.css` | Die fertigen Komponenten-Stile (Präfix `k-`). Das ist die Wahrheit für Abstände, Größen und Hover. |
| `tokens.json` | Dieselben Tokens als Daten (für spätere Branchen-Pakete). |
| `BRAND.md` | Regeln: Prinzipien, Farben, Typo, Bildsprache, Ton. |
| `referenz/startseite.html` | Komplette Startseite als Referenz. Im Browser öffnen, unten rechts das Theme umschalten. So soll es am Ende in Next.js aussehen. |

## So kommt es in dein Projekt (sham-vorschau)

1. Ordner nach `design/kanzlei/` im Projekt kopieren.
2. In Cursor den Prompt aus `CURSOR-PROMPT.md` in den Agent-Chat einfügen.
3. Wenn die Startseite steht: `referenz/startseite.html` und `/demo/beratung` nebeneinander öffnen und vergleichen.
4. Danach in dieser Reihenfolge: `/animate` für Animationen, `/web-design-guidelines` und `/vercel-react-best-practices` zum Prüfen, am Handy ansehen.

Tailwind v3 statt v4? Dann sag Cursor, es soll `tailwind-theme.css` in `theme.extend.colors` in `tailwind.config` übersetzen, die Variablen bleiben gleich.
