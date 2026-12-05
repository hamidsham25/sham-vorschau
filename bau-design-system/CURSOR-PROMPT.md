Baue die neue Template-Familie „Bau und Ausbau“ unter /demo/bau. Das Design steht fest und liegt in design/bau/. Setze es 1:1 um, ändere keine Farben, Schriften, Größen oder Abstände.

1. Lies zuerst design/bau/BRAND.md, tokens.css, bau.css und referenz/startseite.html. Die Referenzseite ist das Zielbild. Öffne sie im Browser und vergleiche am Ende beide Seiten nebeneinander.

2. Schrift: Archivo über next/font/google mit axes: ["wdth"] und variable: "--font-archivo". Die Variable nur auf dem Wrapper der Bau-Familie setzen, nicht global. Keine andere Schrift verwenden.

3. CSS einbinden: tokens.css und bau.css importieren (im Layout der Demo oder in app/globals.css, so wie es bei design/kanzlei/ gelöst ist). tailwind-theme.css nach @import "tailwindcss" einfügen. Alles gilt nur innerhalb von .bau, Garten und Kanzlei bleiben unberührt.

4. Registriere die Familie „bau“ genauso wie garten und beratung (content/demos.ts und die Zuordnung unter /demo/[familie]). Die Demo nur unter /demo/bau ausgeben, nicht zusätzlich unter /[slug].

5. Für jede Sektion aus der Referenz eine eigene Komponente unter components/bau/ anlegen: Header (inklusive MobileNav), Hero, TrustBar, Services und ServiceCard, References und ReferenceCard, BeforeAfter, About, Steps, Reviews, ServiceAreaMap, Career, Faq, ContactForm, Footer, MobileBar, NotdienstBar. Die b-Klassen aus bau.css übernehmen, damit Hover-Zustände und Abstände exakt gleich bleiben. Für Layout drumherum Tailwind mit den bau-Farben, nie Hex-Werte direkt.

6. Template unter templates/bau/: rendert die Sektionen in der Reihenfolge aus BRAND.md. Optionale Module (NotdienstBar, BeforeAfter) nur, wenn sie im Branchen-Paket stehen.

7. Branchen-Paket content/bau/maler.ts mit Typen in content/bau/types.ts, Struktur wie bei der Garten-Familie. Inhalte exakt wie in der Referenz (Malerbetrieb Brandt, Langenhagen). Felder:
   - firma: Name, Logo-Text, Unterzeile, Telefon, WhatsApp, E-Mail, Adresse, Zeiten
   - theme: base ("tiefblau" | "anthrazit"), accent ("rot" | "orange" | "gelb" | "blau" | "gruen"), ton ("mittel" | "rau" | "edel"), optional customAccent mit den sechs Akzent-Tokens aus BRAND.md
   - hero (Label, Titel, Lead, Bild oder Video, optional verfuegbarkeit), trust[], leistungen[], referenzen[] (Titel, Ort, Jahr, Bild)
   - module: optional notdienst und vorherNachher
   - ueber, ablauf[], bewertungen (Schnitt, Anzahl, Google-Link, Einträge), einsatzgebiet (sitz, ringeKm, orte[]), karriere (Lead, Vorteile, Stellen), faq[], kontakt (Leistungs-Chips, Antwortversprechen)
   Theme als data-base, data-accent und data-ton auf dem .bau-Wrapper. customAccent als inline style mit den CSS-Variablen.

8. ServiceAreaMap (Signature): SVG aus den Daten berechnen, Formel und Ring-Beschriftung wie in BRAND.md und im Script der Referenz. Server-Komponente für das SVG, kleine Client-Komponente nur für die Auswahl. Die Ortsliste sind echte Buttons mit aria-pressed, die Detailzeile hat aria-live="polite". Hannover ist beim Laden ausgewählt.

9. Header: sticky weißer Block mit drei Feldern. Klasse is-scrolled ab 40px Scroll (kleiner Client-Hook). Mobil ab 760px: Burger mit aria-expanded und aria-controls, Menü schließt beim Klick auf einen Link.

10. Bilder: next/image. Bis echte Fotos da sind, bleiben die Flächen in surface-100 wie in der Referenz. Hero mit dunkler Fläche (night-900).

11. Kontaktformular: Client-Komponente, noch ohne Versand. Chips als Checkboxen, Foto-Upload zeigt die Anzahl der gewählten Bilder an. Nach dem Absenden eine Bestätigung im Formular anzeigen.

12. Mobil: Breakpoints 1080, 960 und 760px wie in bau.css. MobileBar unten fixiert mit Safe-Area.

13. Semantik: genau ein h1 (Hero), echte Links mit tel: und mailto:, Formularfelder mit label, Fokus-Rahmen nicht entfernen.

Noch keine Animationen einbauen, die kommen im nächsten Schritt mit /animate. Plane dafür nur saubere Wrapper ein. Nutze /frontend-design in diesem Schritt nicht.

Animationen für danach (Hinweis für /animate): ruhig und solide. Sanftes Einblenden mit leichtem Hochschieben beim Scrollen (ease-out, 400 bis 600 ms, nur einmal). Der Hero-Block schiebt sich beim Laden von unten ins Bild. Zahlen in der Vertrauensleiste zählen einmal hoch. Die Punkte der Einsatzkarte erscheinen gestaffelt von innen nach außen. Hover wie in bau.css. Kein Parallax, kein Bounce, kein Scroll-Hijacking. prefers-reduced-motion respektieren.

Wenn du fertig bist: Build prüfen, dann zeig mir, welche Dateien du angelegt hast.
