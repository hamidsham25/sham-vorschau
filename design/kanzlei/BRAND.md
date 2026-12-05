# Vorschau Kanzlei

Design System für die Template-Familie „Beratung und Verwaltung“ von Sham Studio: Steuerberater, Rechtsanwälte, Hausverwaltung, Immobilienmakler und Bestatter. Seriös, hochwertig und für den deutschen Markt gemacht.

## Die Idee in einem Satz

Der Vertrauens-Look einer klassischen deutschen Kanzlei (Grau, ein kräftiger Akzent, Kontakt immer sichtbar) mit der modernen Machart eines internationalen Templates (große ruhige Typografie, viel Luft, Eyebrow-Linien, Kennzahlen-Leiste).

## Woher die Bausteine kommen

| Von KSG Kanzlei Schwede, Gewert & Kollegen | Von Jurida (Framer-Template) |
| --- | --- |
| Grau-Rot als vertraute, deutsche Farbwelt | Große, ruhige Headlines in mittlerem Gewicht |
| Konkrete Headline mit Stadt („Partner im Recht in Hannover“) | Hero mit dunkel abgedecktem Foto, Text unten links |
| Großer roter Karriere-Block mit offenen Stellen | Eyebrow mit Linie vor jeder Sektion |
| Leistungskarten mit Bild und farbigem Titel | Kennzahlen-Leiste mit Haarlinien |
| Klassische deutsche Navigation | Vertrauen über Porträts („über 800 Mandanten“) |

Bewusst **nicht** übernommen: Stockfotos mit Richterhammer oder Teddybär, bunte Siegel-Grafiken, vage Zahlen wie „viele“, englische Begriffe, Wolkenkratzer-Fotos.

## Prinzipien

1. **Vertrauen vor Wirkung.** Telefon, Adresse und Öffnungszeiten stehen ganz oben (Topbar). Echte Gesichter, echte Zahlen, echte Siegel.
2. **Ein Akzent, sparsam.** accent-600 nur für Primär-Button, Eyebrow-Linien, Rollen im Team und höchstens einen großen Block (Karriere). Der Rest ist Weiß, warmes Grau und Graphit.
3. **Eckig und linear.** radius-0 für Buttons, Karten und Bilder. Haarlinien (line-200) statt Schatten. Das wirkt juristisch präzise.
4. **Ruhige Typografie.** Eine Schrift (DM Sans), Headlines in 500 statt fett, enge Laufweite bei großen Größen.
5. **Deutsch und konkret.** Sie-Ansprache, keine Anglizismen, Stadt und Fach in der Headline.

## Farben und der Premium-Regler

Die Themes sind der Regler aus dem Konzept. Nur die Akzentfarbe ändert sich, alles andere bleibt gleich.

| Theme | accent-600 | Passt für |
| --- | --- | --- |
| **Kanzleirot** (Standard) | #9e1b1e | Rechtsanwälte, Steuerberater mit Profil |
| **Navy** (sachlich) | #1e3a5f | Steuerberater, Hausverwaltung |
| **Messing** (premium) | #7a5e2e | Immobilienmakler, gehobene Kanzleien |

Feste Farben: surface-0 (Weiß), surface-50 (warmes Hellgrau für jede zweite Sektion), ink-900/700/500 für Text, night-900 für Hero, CTA-Band und Footer. Bestatter: Theme Navy, aber ohne Karriere-Block und mit mehr surface-50.

Kontraste: ink-700 auf surface-50 9,5:1, ink-500 auf surface-0 mind. 4,9:1, Weiß auf jedem accent-600 mind. 6:1, night-300 auf night-900 11:1.

## Typografie

DM Sans von Google Fonts in 400, 500 und 600. display (64px) nur im Hero, h2 (36px) für Sektionen, h3 (24px) für Karten, lead (19px) unter Headlines, body (16px). Mobil: display 40px, h1 34px, h2 28px. Fließtext max. text-max (640px) breit.

## Layout

- Container max. container-max (1200px), Seitenrand space-12 (48px), mobil space-6.
- Sektionsabstand space-24 (96px), mobil space-16.
- Raster: 12 Spalten, Karten 3-spaltig mit space-6 Gap.
- Sektionen wechseln zwischen surface-0 und surface-50, dunkle Sektionen (night-900) höchstens zweimal pro Seite: Hero und CTA-Band.

## Bildsprache

Echte Fotos der Kanzlei: Gebäude, Empfang, Besprechungsraum, Team. Ruhig, natürliches Licht, leicht entsättigt. Über dunklen Flächen immer overlay. Bis die Kundenfotos da sind: lizenzfreie Fotos von Unsplash oder Pexels, die nach einem echten deutschen Büro aussehen, keine US-Großraumbüros.

## Ton

Sachlich, freundlich, klar. Kurze Sätze. Beispiele:
- Headline: „Steuern mit Klarheit, Erfahrung und Vertrauen.“
- Button: „Erstgespräch anfragen“, „Termin vereinbaren“, „Leistungen ansehen“
- Nicht: „Your Next Step Starts Here“, „Wir sind Ihr kompetenter Partner für alle Fragen“.

## Komponenten

Topbar, Header, Button, Eyebrow, Hero, StatRow, ServiceCard, TeamCard, TrustBar, CareerBlock, CtaBand, FaqItem, ContactPanel. Alle Stile liegen in `components/bundle.css` mit dem Präfix `k-` und lesen ausschließlich Tokens. Im Next.js-Template werden die Tokens als CSS-Variablen übernommen, das Theme setzt das Branchen-Paket über `data-theme`.

## Noch offen

- Seitenaufbau (Reihenfolge der Sektionen) pro Branche festlegen
- Makler-Bausteine: Objektliste, Wertermittlung als Leadmagnet
- Footer und mobile Navigation
- Optionale Serifenschrift für Headlines im Messing-Theme prüfen
