# Vorschau Bau: Brand Book

Template-Familie „Bau und Ausbau“ für `sham-vorschau`. Ein Design System für neun Gewerke:
Dachdecker, Zimmerei, Fensterbau, Metallbau, Maler, Fliesenleger, Bodenleger, Badsanierung, Tischlerei.
Hauptbeispiel ist der Maler. Getestet wird mit Dachdecker (außen, rau) und Badsanierung (innen, edel).

## Leitidee

**Weiße Blöcke auf einem sichtbaren Raster.** Der Header ist ein weißer Block, der genau am Inhaltsraster
sitzt und in Felder mit Haarlinien geteilt ist. Der Hero-Text sitzt in einem zweiten weißen Block über einem
großen Foto oder Video. Wie auf einem Werkplan: Ordnung, Haarlinien, Nummern, gesperrte Beschriftungen.
Hochwertig, aber nicht verspielt. Die Fotos tragen die Branche, die Basis bleibt neutral.

Vorbild für Header und Hero: holzrex.de. Das restliche Holzrex-Design ist für die Zielgruppe zu modern
und wird nicht übernommen.

## Zielgruppe und Ziel

Handwerksbetriebe in und um Hannover mit veralteter Website. Die Seite muss in dieser Reihenfolge leisten:
1. Vertrauen schaffen (echte Projekte mit Ort, Meisterbetrieb, Bewertungen, ein Gesicht)
2. Anfragen bringen (Telefon immer sichtbar, Foto-Anfrage, Antwortversprechen)
3. Fachkräfte und Azubis ansprechen (Karriere ist gleichwertig, nicht im Footer versteckt)

## Farben

Zwei Hauptfarben und ein Akzent.

| Rolle | Token | Tiefblau (Standard) | Anthrazit |
| --- | --- | --- | --- |
| Hauptfarbe hell (Flächen) | `--surface-50` | #f2f3f1 | #f3f3f1 |
| Hauptfarbe dunkel (Text) | `--ink-900` | #17263a | #1f2225 |
| Hauptfarbe dunkel (Sektionen) | `--night-900` | #1e2f44 | #24272a |
| Haarlinien | `--line-200` | #d3d7d2 | #d6d6d2 |

**Basis wählen:** Tiefblau ist Standard und passt zu roten, orangen, gelben und blauen Logos.
Anthrazit nehmen, wenn das Logo sich mit Blau beißt (Grün, Braun, Violett).

**Akzent = Kundenlogo.** Presets: `rot` (Standard, Maler-Demo), `orange`, `gelb`, `blau`, `gruen`.
Eine andere Kundenfarbe wird im Branchen-Paket gesetzt. Pflicht-Tokens:
`--accent-600` (Fläche), `--accent-700` (Hover), `--accent-50` (zarte Fläche), `--accent-text` (Schrift auf Weiß,
mindestens 4,5:1), `--accent-on-dark` (Schrift auf Dunkel, mindestens 4,5:1), `--on-accent` (Schrift auf dem Akzent).

**Regeln für den Akzent**
- Nur für Aktionen und Marker: Anfrage-Button, Kontaktfeld im Header, aktive Punkte, Hover-Linien, kurze Labels.
- Nie als großer Hintergrund (kein rotes CTA-Band, keine roten Sektionen).
- Schrift auf dem Akzent nach Kontrast, nicht nach Geschmack: dunkel auf Gelb und Orange, weiß auf Rot, Blau, Grün.
- Text in Akzentfarbe immer über `--accent-text`, nie über `--accent-600`.
- Fokus-Rahmen sind immer `--ink-900` (auf Dunkel weiß), damit sie auch bei Gelb sichtbar bleiben.

**Abgrenzung zur Kanzlei-Familie:** Die Kanzlei nutzt Graphit, warmes Hellgrau und ein tiefes Kanzleirot mit Serif.
Bau nutzt kühles Hellgrau, Tiefblau, ein klares Signalrot und eine Grotesk. Nicht angleichen.

## Schrift

Eine Familie: **Archivo** (variabel, Achsen `wght` 100 bis 900 und `wdth` 62 bis 125), über `next/font/google`.
Keine zweite Schrift. Keine DM Sans, Inter, Geist oder Satoshi.

| Stil | Größe | Details |
| --- | --- | --- |
| Display (H1) | clamp(42px, 6vw, 88px) / 0.98 | Gewicht und Breite aus dem Ton, Laufweite −0.02em |
| H2 | clamp(34px, 4.2vw, 58px) / 1.02 | wie Display |
| H3 | 22px / 1.25 | 650 |
| Lead | 19px / 1.55 | 400, max. 620px breit |
| Text | 17px / 1.6 | 400 (mobil 16px) |
| Label | 12px, Versalien | 600, Breite 112, Sperrung 0.18em, nur für kurze Wörter |

**Ton (Regler `data-ton`)** steuert nur die Headlines:
- `mittel` (Standard, Maler): Gewicht 760, Breite 88
- `rau` (Dachdecker, Zimmerei, Metallbau): Gewicht 820, Breite 72, schmal und kräftig
- `edel` (Bad, Tischlerei): Gewicht 540, Breite 106, breit und ruhig

## Formen und Raster

- Eckig: Radius 0 für Buttons, Karten, Felder. Rund sind nur Statuspunkte und Kartenpunkte.
- Haarlinien (`--line-200`) statt Schatten. Schatten nur am Header, wenn gescrollt.
- Container 1280px, Gutter 24px (mobil 16px).
- Sichtbares Raster (`.b-raster`): drei Spalten mit Haarlinien. Nur in Sektionen, deren Inhalt auf drei Spalten
  sitzt (Leistungen). Nie hinter Fließtext oder 2- und 4-Spalten-Layouts.
- Nummern wie auf einem Plan: 01, 02, 03 (Leistungen, Ablauf).

## Header

Weißer Block auf dem Raster, sticky, in drei Felder geteilt: Logo, Navigation, Kontakt.
- Navigation rechtsbündig, 12px Versalien mit Sperrung, Hover und aktiver Punkt als Unterstrich im Akzent.
- Kontaktfeld: „Anrufen“ mit Nummer (ab 1080px ausgeblendet), daneben das Anfrage-Feld in voller Höhe im Akzent.
  Das ist die einzige Akzentfläche im Header.
- Kein Menü-Button auf dem Desktop. Mobil: Logo und Burger, die Kontaktwege liegen in der Leiste unten.

## Hero

Großes Foto oder Video über die volle Breite, Header liegt darüber. Der Text sitzt in einem weißen Block unten links
(max. 860px): Label, H1 mit Gewerk und Ort, Lead, zwei Buttons (Anfrage im Akzent, Projekte als Umriss),
darunter eine Meta-Zeile mit Verfügbarkeit, Google-Bewertung und Antwortzeit.
Mobil: Foto oben (46vh), Block darunter.

## Bildsprache

Die Fotos tragen die Branche. Echte Baustellen und fertige Räume, Tageslicht, Hände, Material, Details.
Keine lachenden Stockfoto-Handwerker mit Helm und Daumen hoch.
Die Vorlage muss auch mit mittelmäßigen Handyfotos gut aussehen: feste Seitenverhältnisse (4:3 für Karten,
16:9 für Vorher-Nachher, 4:5 für Porträts), `object-fit: cover`, keine Rahmen oder Effekte.

## Sektionen (feste Reihenfolge)

1. Header
2. Hero
3. Vertrauensleiste (4 Werte)
4. Leistungen (6 Karten auf dem Raster)
5. Referenzen (Ort, Jahr, Projekt)
6. Optionale Module des Gewerks
7. Über uns (Inhaber mit Foto und Zitat)
8. Ablauf (4 Schritte)
9. Bewertungen
10. Einsatzkarte (Signature)
11. Karriere (dunkle Sektion)
12. FAQ
13. Kontakt mit Foto-Anfrage
14. Footer, mobil zusätzlich die Leiste unten (Anrufen, WhatsApp, Anfrage)

## Signature: Einsatzkarte

Jede Seite der Familie bekommt ein Element, das heraussticht und gleichzeitig verkauft.
Bei Bau ist das die **Einsatzkarte**: eine schematische Karte im Stil eines Plans, Betrieb in der Mitte,
Entfernungskreise bei 10, 20 und 30 km, jeder Ort als Punkt (Größe nach Anzahl Projekte).
Daneben die Liste der Orte. Ein Klick zeigt, was dort zuletzt gemacht wurde.

Warum: Der Besucher sucht sofort seinen eigenen Ort. Findet er ihn, ist das stärker als jede Behauptung.
Die Karte ist reines SVG aus Daten, ohne Google Maps, also ohne Cookie-Banner und datenschutzfreundlich.

Daten im Branchen-Paket: `einsatzgebiet.sitz` (Name, lat, lng), `ringeKm`, `orte[]` (Name, lat, lng, projekte, zuletzt).
Projektion: `x = (lng − lng0) · cos(lat0) · 111,32`, `y = −(lat − lat0) · 110,57` (in km).
Ring-Beschriftungen liegen unten links auf dem Kreis (45°), dort liegen am seltensten Orte.

Zwei kleine Extras, die ebenfalls herausstechen:
- **Verfügbarkeit** im Hero („Freie Termine ab KW 3“): ehrlich, selten, glaubwürdig. Optional.
- **Foto-Anfrage**: Fotos direkt im Formular hochladen, damit der Betrieb einen Preisrahmen nennen kann.

## Optionale Module pro Gewerk

| Modul | Gewerke | Stand |
| --- | --- | --- |
| Vorher-Nachher-Slider | Maler, Badsanierung, Bodenleger, Dachdecker | gebaut |
| Notdienst-Leiste über dem Header | Dachdecker, Fensterbau, Zimmerei | CSS da |
| Detailgalerie (Kanten, Fugen, Oberflächen) | Maler, Fliesenleger, Bodenleger | offen |
| Förderung (BEG, KfW, Pflegekasse) | Dachdecker, Fensterbau, Badsanierung | offen |
| Planung und Ausstellung | Badsanierung, Fliesenleger, Tischlerei | offen |
| Maßanfertigung mit Werkstatt | Tischlerei, Metallbau, Zimmerei | offen |
| Gewerbe und Hausverwaltungen | Maler, Dachdecker, Metallbau | offen |
| Geteilter Hero (zwei Sparten) | Zimmerei und Tischlerei, Fenster und Metallbau | offen |

Neue Module nur mit vorhandenen Tokens und `b-`-Mustern bauen. Kein eigenes Layout pro Gewerk.

## Texte

- Kunden werden gesiezt. In der Karriere-Sektion wird geduzt.
- Headlines konkret, mit Ort: „Malerbetrieb für Langenhagen und Hannover“, nicht „Qualität aus Leidenschaft“.
- Versprechen, die man prüfen kann: Antwortzeit, Festpreis, Abdecken und Endreinigung, Abnahme vor Rechnung.
- Kein Gedankenstrich zwischen Sätzen. Punkt oder Komma.

## Nicht machen

- Keine Pill-Buttons und kein Glas-Effekt (halbtransparente, geblurrte Buttons auf Fotos).
- Keine Verläufe als Dekoration, keine Emojis, keine Karten mit farbigem Rand links.
- Kein großes Akzent-Band, keine Akzent-Sektionen.
- Keine Template-Navbar mit zentrierten Links.
- Keine Parallax-Effekte, kein Scroll-Hijacking.
