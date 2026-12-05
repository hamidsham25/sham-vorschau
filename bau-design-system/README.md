# design/bau

Design-Paket für die Template-Familie „Bau und Ausbau“ in sham-vorschau.

## Inhalt

- `tokens.css`: Farben, Abstände, Schrift-Variablen. Gilt nur innerhalb von `.bau`.
  Regler: `data-base` (tiefblau, anthrazit), `data-accent` (rot, orange, gelb, blau, gruen), `data-ton` (mittel, rau, edel).
- `bau.css`: alle Komponenten mit Präfix `b-`, inklusive Hover und Responsive (1080, 960, 760px).
- `tailwind-theme.css`: Tailwind-v4-Mapping (`bg-bau-accent`, `text-bau-ink-700`, `font-bau` …).
- `BRAND.md`: das Brand Book. Bleibt im Projekt und wird bei Änderungen aktualisiert.
- `referenz/startseite.html`: komplette Maler-Startseite als Zielbild, unten links ein Umschalter für Basis, Akzent und Ton.
  Auch per URL: `startseite.html?accent=gelb&ton=rau` oder `?base=anthrazit&accent=gruen&ton=edel`.
- `referenz/fonts/archivo-variable.woff2`: nur für die Referenzseite. In Next.js kommt Archivo über next/font.
- `CURSOR-PROMPT.md`: der Prompt für den Agent-Chat in Cursor.

## So gehst du vor

1. Den Ordner nach `design/bau/` in sham-vorschau kopieren.
2. Den Inhalt von `CURSOR-PROMPT.md` in Cursor einfügen.
3. `referenz/startseite.html` und `/demo/bau` nebeneinander vergleichen.
4. Danach `/animate`, dann `/web-design-guidelines`, `/vercel-react-best-practices` und der Handy-Test.
5. Test mit Dachdecker (`accent: "gelb"`, `ton: "rau"`, Notdienst-Leiste) und Badsanierung (`accent: "blau"`, `ton: "edel"`).

Falls das Projekt noch auf Tailwind v3 läuft: Cursor soll das Mapping in die `tailwind.config` übersetzen.

## Aufräumen nach der Umsetzung

Behalten: `tokens.css`, `bau.css`, `tailwind-theme.css`, `BRAND.md`.
Kann danach weg: `referenz/`, `CURSOR-PROMPT.md`, `README.md`.
