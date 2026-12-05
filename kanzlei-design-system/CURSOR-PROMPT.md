Baue die Template-Familie „Beratung und Verwaltung“ unter /demo/beratung. Das Design ist fertig und liegt in design/kanzlei/. Setze es pixelgenau um, erfinde keine eigenen Farben, Größen oder Abstände.

Lies zuerst:
- design/kanzlei/BRAND.md (Regeln)
- design/kanzlei/tokens.css und design/kanzlei/kanzlei.css (alle Werte)
- design/kanzlei/referenz/startseite.html (das Zielbild, Sektion für Sektion)

Umsetzung:
1. Schrift: DM Sans über next/font/google (Gewichte 400, 500, 600) mit `variable: "--font-dm-sans"`, nur im Layout von /demo/beratung.
2. tokens.css und kanzlei.css im Layout von /demo/beratung importieren. Den Inhalt der Route in `<div className="kanzlei" data-theme={theme}>` legen. Das Theme kommt aus dem Branchen-Paket (Steuerberater: "navy", Anwälte: "kanzleirot", Makler: "messing"). Andere Familien wie /demo/garten dürfen nicht betroffen sein.
3. tailwind-theme.css in globals.css nach `@import "tailwindcss";` einfügen.
4. Für jede Sektion aus der Referenz eine eigene Komponente unter components/kanzlei/ anlegen: Topbar, Header, Hero, StatRow, About, Services (ServiceCard), TrustBar, Team (TeamCard), CareerBlock, Faq, CtaBand, ContactPanel, Footer. Die `k-`-Klassen aus kanzlei.css übernehmen, damit Hover-Zustände und Abstände exakt gleich bleiben. Für neues Layout drumherum Tailwind mit den `kz-`-Farben verwenden, nie Hex-Werte direkt.
5. Alle Texte, Leistungen, Teammitglieder, Zahlen, Stellen, FAQ und Kontaktdaten kommen aus einem Branchen-Paket (z. B. content/beratung/steuerberater.ts) mit derselben Struktur wie bei der Garten-Familie. Fang mit dem Paket „Steuerberater“ an, Inhalte wie in der Referenz.
6. Bilder: next/image. Bis echte Fotos da sind, bleiben die Flächen in surface-100 wie in der Referenz.
7. Mobil: Breakpoint 760px wie in kanzlei.css. Header bekommt ein Burger-Menü, die Topbar zeigt nur die Telefonnummer als tel:-Link.
8. Semantik: ein h1 (Hero), echte Links mit tel: und mailto:, Formular mit label, Fokus-Rahmen nicht entfernen.

Noch keine Animationen einbauen, die kommen im nächsten Schritt mit /animate. Plane dafür nur saubere Wrapper ein.

Animationen für danach (Hinweis für /animate): ruhig und seriös. Sanftes Einblenden mit leichtem Hochschieben beim Scrollen (ease-out, 400 bis 600 ms, nur einmal), Hero-Inhalt gestaffelt, Kennzahlen zählen einmal hoch, Hover wie in kanzlei.css (Pfeil, Akzentlinie auf Karten). Kein Parallax, kein Bounce, kein Scroll-Hijacking. prefers-reduced-motion respektieren.

Wenn du fertig bist: Build prüfen, dann zeig mir, welche Dateien du angelegt hast.
