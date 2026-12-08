import type { Branche } from "@/lib/lead";
import type { BauInhalt } from "./types";

/** Branchen-Paket Maler: Inhalte exakt wie in design/bau/referenz/startseite.html. */
export const malerInhalt = {
  firma: {
    name: "Malerbetrieb Brandt",
    logoText: "BRANDT",
    unterzeile: "Malerbetrieb",
    logoKuerzel: "B",
    telefon: "0511 123 456 0",
    whatsapp: "0170 123 456 7",
    email: "info@maler-brandt.de",
    adresse: {
      strasse: "Walsroder Straße 1",
      plz: "30851",
      ort: "Langenhagen",
    },
    zeiten: ["Mo bis Do 7 bis 16 Uhr", "Fr 7 bis 13 Uhr"],
  },
  theme: {
    base: "tiefblau",
    accent: "rot",
    ton: "mittel",
  },
  hero: {
    label: "Meisterbetrieb seit 1987",
    titel: "Malerbetrieb für Langenhagen und Hannover",
    lead: "Innenräume, Fassaden und Böden aus einer Hand. Wir decken ab, arbeiten sauber und sind zum vereinbarten Termin da.",
    bild: "/bau/hero.jpg",
    verfuegbarkeit: "Freie Termine ab KW 3",
    bewertungsZeile: "4,9 bei 126 Google-Bewertungen",
    antwortZeit: "Antwort innerhalb von 24 Stunden",
  },
  trust: [
    {
      wert: "1987",
      text: "Meisterbetrieb, eingetragen bei der HWK Hannover",
    },
    {
      wert: "4,9",
      text: "aus 126 Google-Bewertungen",
    },
    {
      wert: "2.400+",
      text: "Projekte in der Region Hannover",
    },
    {
      wert: "14",
      text: "Mitarbeitende, davon 3 Azubis",
    },
  ],
  leistungenTitel: "Alles, was ein Malerbetrieb können muss",
  leistungenAside:
    "Für Eigentümer, Mieter, Hausverwaltungen und Gewerbe. Jede Leistung bekommen Sie auch einzeln.",
  leistungen: [
    {
      nummer: "01",
      titel: "Innenanstrich und Tapeten",
      text: "Wände, Decken und Treppenhäuser. Mit Abdecken, Spachteln und Endreinigung.",
      bildLabel: "Foto: Wohnraum frisch gestrichen",
      bild: "/bau/leistung-innen.jpg",
    },
    {
      nummer: "02",
      titel: "Fassadenanstrich",
      text: "Reinigen, ausbessern, streichen. Inklusive Gerüst und Farbberatung vor Ort.",
      bildLabel: "Foto: Fassade mit Gerüst",
      bild: "/bau/leistung-fassade.jpg",
    },
    {
      nummer: "03",
      titel: "Lackierarbeiten",
      text: "Fenster, Türen, Treppen und Heizkörper. Langlebig und gleichmäßig.",
      bildLabel: "Foto: Fensterrahmen lackiert",
      bild: "/bau/leistung-lack.jpg",
    },
    {
      nummer: "04",
      titel: "Wärmedämmung",
      text: "Wärmedämmverbundsysteme für Bestand und Neubau, auf Wunsch mit Förderberatung.",
      bildLabel: "Foto: Dämmplatten an Fassade",
      bild: "/bau/leistung-daemmung.jpg",
    },
    {
      nummer: "05",
      titel: "Bodenbeläge",
      text: "Vinyl, Teppich und Designböden. Untergrund vorbereiten inklusive.",
      bildLabel: "Foto: Vinylboden verlegt",
      bild: "/bau/leistung-boden.jpg",
    },
    {
      nummer: "06",
      titel: "Gestaltung und Techniken",
      text: "Kalkputz, Spachteltechnik und Akzentwände für Räume mit Charakter.",
      bildLabel: "Foto: Kalkputz im Detail",
      bild: "/bau/leistung-gestaltung.jpg",
    },
  ],
  referenzenTitel: "Arbeiten aus der Nachbarschaft",
  referenzenAside:
    "Echte Projekte mit Ort und Jahr. Auf Wunsch nennen wir Ihnen Kunden in Ihrer Nähe als Ansprechpartner.",
  referenzen: [
    {
      titel: "Fassade Altbau",
      ort: "Langenhagen",
      jahr: "2025",
      bildLabel: "Foto: Altbau-Fassade nach Anstrich",
      bild: "/bau/ref-fassade.jpg",
      wide: true,
    },
    {
      titel: "Treppenhaus, 4 Etagen",
      ort: "Hannover-List",
      jahr: "2025",
      bildLabel: "Foto: Treppenhaus",
      bild: "/bau/ref-treppenhaus.jpg",
    },
    {
      titel: "Wohnzimmer in Kalkputz",
      ort: "Isernhagen",
      jahr: "2024",
      bildLabel: "Foto: Wohnzimmer Kalkputz",
      bild: "/bau/ref-wohnzimmer.jpg",
    },
    {
      titel: "Bürofläche, 600 m²",
      ort: "Laatzen",
      jahr: "2024",
      bildLabel: "Foto: Bürofläche",
      bild: "/bau/ref-buero.jpg",
    },
    {
      titel: "Haustüren und Fenster",
      ort: "Burgwedel",
      jahr: "2023",
      bildLabel: "Foto: Haustür lackiert",
      bild: "/bau/ref-tueren.jpg",
    },
  ],
  module: {
    vorherNachher: {
      label: "Vorher und nachher",
      titel: "Eine Fassade in Garbsen, zwölf Arbeitstage später",
      aside: "Ziehen Sie den Regler, um den Unterschied zu sehen.",
      vorherLabel: "Vorher",
      nachherLabel: "Nachher",
      vorherBild: "/bau/ba-vorher.jpg",
      nachherBild: "/bau/ba-nachher.jpg",
    },
  },
  ueber: {
    label: "Über uns",
    titel: "Ein Familienbetrieb in zweiter Generation",
    lead: "Mein Vater hat den Betrieb 1987 gegründet. Heute arbeiten wir mit 14 Leuten für Privatkunden, Hausverwaltungen und Gewerbe in der Region.",
    fakten: [
      "Meisterbetrieb, Maler-Innung Hannover",
      "Schriftliches Festpreis-Angebot",
      "Abdecken und Endreinigung inklusive",
      "Fester Ansprechpartner pro Projekt",
    ],
    zitat:
      "Wir verlassen jede Baustelle so, wie wir sie vorgefunden haben. Nur schöner.",
    zitatAutor: "Thomas Brandt, Malermeister und Inhaber",
    bildLabel: "Porträt: Inhaber im Betrieb",
    bild: "/bau/about.jpg",
  },
  ablaufTitel: "Von der Anfrage bis zur Abnahme",
  ablauf: [
    {
      titel: "Anfrage",
      text: "Rufen Sie an oder schicken Sie uns Fotos. Wir melden uns innerhalb von 24 Stunden.",
    },
    {
      titel: "Besichtigung",
      text: "Wir kommen vorbei, messen auf und beraten Sie zu Farben und Material. Kostenlos.",
    },
    {
      titel: "Angebot",
      text: "Sie bekommen ein schriftliches Angebot zum Festpreis und einen festen Starttermin.",
    },
    {
      titel: "Ausführung",
      text: "Pünktlich, sauber und mit Abnahme gemeinsam mit Ihnen. Erst dann schreiben wir die Rechnung.",
    },
  ],
  bewertungen: {
    schnitt: "4,9",
    anzahl: 126,
    googleLink: "#",
    titel: "4,9 von 5 bei 126 Google-Bewertungen",
    eintraege: [
      {
        name: "Sabine K.",
        meta: "Wohnung in Langenhagen",
        text: "Pünktlich angefangen, alles abgedeckt und nach drei Tagen fertig. Man hat nicht gemerkt, dass Handwerker im Haus waren.",
        sterne: 5,
      },
      {
        name: "Hausverwaltung Meier",
        meta: "Hannover",
        text: "Wir betreuen 40 Objekte und arbeiten seit Jahren mit Brandt. Angebote kommen schnell, Termine werden gehalten.",
        sterne: 5,
      },
      {
        name: "Familie Özdemir",
        meta: "Einfamilienhaus in Isernhagen",
        text: "Super Farbberatung für unsere Fassade. Das Ergebnis sieht genau so aus wie auf dem Muster.",
        sterne: 5,
      },
    ],
  },
  einsatzgebiet: {
    sitz: { name: "Langenhagen", lat: 52.447, lng: 9.739 },
    ringeKm: [10, 20, 30],
    orte: [
      {
        name: "Hannover",
        lat: 52.376,
        lng: 9.732,
        projekte: 980,
        zuletzt: "Treppenhaus, 4 Etagen, Hannover-List (2025)",
      },
      {
        name: "Langenhagen",
        lat: 52.447,
        lng: 9.739,
        projekte: 610,
        zuletzt: "Fassade Altbau (2025)",
        sitz: true,
      },
      {
        name: "Isernhagen",
        lat: 52.433,
        lng: 9.853,
        projekte: 190,
        zuletzt: "Wohnzimmer in Kalkputz (2024)",
      },
      {
        name: "Garbsen",
        lat: 52.418,
        lng: 9.598,
        projekte: 150,
        zuletzt: "Fassade Einfamilienhaus (2025)",
      },
      {
        name: "Laatzen",
        lat: 52.315,
        lng: 9.800,
        projekte: 120,
        zuletzt: "Bürofläche, 600 m² (2024)",
      },
      {
        name: "Burgwedel",
        lat: 52.493,
        lng: 9.858,
        projekte: 95,
        zuletzt: "Haustüren und Fenster (2023)",
      },
      {
        name: "Wedemark",
        lat: 52.532,
        lng: 9.714,
        projekte: 80,
        zuletzt: "Kinderzimmer und Flur (2025)",
      },
      {
        name: "Lehrte",
        lat: 52.372,
        lng: 9.977,
        projekte: 60,
        zuletzt: "Praxisräume (2024)",
      },
      {
        name: "Burgdorf",
        lat: 52.446,
        lng: 10.006,
        projekte: 45,
        zuletzt: "Wohnung nach Auszug (2025)",
      },
      {
        name: "Wunstorf",
        lat: 52.424,
        lng: 9.435,
        projekte: 40,
        zuletzt: "Fassade Reihenhaus (2024)",
      },
    ],
  },
  karriere: {
    label: "Karriere",
    titel: "Wir suchen Leute, die gern ordentlich arbeiten",
    lead: "Feste Teams, moderne Maschinen und Baustellen in der Region. Abends bist du zu Hause.",
    vorteile: [
      "Bezahlung über Tarif",
      "Freitags um 13 Uhr Feierabend",
      "Firmenwagen für Vorarbeiter",
      "Weiterbildung bis zum Meister",
      "Arbeitskleidung und Werkzeug",
      "Übernahme nach der Ausbildung",
    ],
    stellen: [
      {
        titel: "Maler und Lackierer (m/w/d)",
        meta: "Vollzeit · ab sofort",
        href: "#kontakt",
      },
      {
        titel: "Ausbildung Maler und Lackierer (m/w/d)",
        meta: "Start August 2027 · auch Praktikum möglich",
        href: "#kontakt",
      },
      {
        titel: "Vorarbeiter (m/w/d)",
        meta: "Vollzeit · mit Firmenwagen",
        href: "#kontakt",
      },
    ],
    hinweis: "Kein Anschreiben nötig. Lebenslauf reicht, ein Foto vom Zeugnis auch.",
    ctaPrimary: "In 2 Minuten bewerben",
    ctaWhatsApp: "Per WhatsApp",
  },
  faqTitel: "Gut zu wissen",
  faq: [
    {
      frage: "Kostet die Besichtigung etwas?",
      antwort:
        "Nein. Besichtigung, Aufmaß und Angebot sind kostenlos und unverbindlich.",
    },
    {
      frage: "Wie schnell können Sie anfangen?",
      antwort:
        "Aktuell haben wir freie Termine ab KW 3. Kleinere Arbeiten schieben wir oft dazwischen.",
    },
    {
      frage: "Muss ich die Möbel selbst rausräumen?",
      antwort:
        "Nein. Wir rücken Möbel ab, decken alles ab und räumen am Ende wieder ein.",
    },
    {
      frage: "Arbeiten Sie auch für Hausverwaltungen?",
      antwort:
        "Ja, etwa ein Drittel unserer Aufträge kommt von Hausverwaltungen und Gewerbe. Gern auch mit Rahmenvertrag.",
    },
  ],
  kontakt: {
    label: "Anfrage",
    titel: "Schicken Sie uns ein paar Fotos",
    aside:
      "Mit Fotos können wir oft schon einen Preisrahmen nennen, bevor wir vorbeikommen.",
    leistungChips: [
      "Innenräume",
      "Fassade",
      "Lackierarbeiten",
      "Dämmung",
      "Boden",
      "Sonstiges",
    ],
    antwortversprechen: "Antwort innerhalb von 24 Stunden",
    antwortversprechenDetail: "an Werktagen, meist am selben Tag.",
  },
  footerText:
    "Meisterbetrieb für Malerarbeiten in Langenhagen und der Region Hannover. Seit 1987.",
  nav: [
    { label: "Leistungen", href: "#leistungen" },
    { label: "Referenzen", href: "#referenzen" },
    { label: "Über uns", href: "#ueber" },
    { label: "Karriere", href: "#karriere" },
  ],
} satisfies BauInhalt;

const maler = {
  name: "maler",
  familie: "bau",
  claim: malerInhalt.hero.titel,
  intro: malerInhalt.hero.lead,
  leistungen: malerInhalt.leistungen.map((l) => ({
    titel: l.titel,
    text: l.text,
  })),
  ablauf: malerInhalt.ablauf,
  faq: malerInhalt.faq,
  bilder: {
    hero: "/bau/hero.jpg",
    galerie: [
      "/bau/ref-fassade.jpg",
      "/bau/leistung-innen.jpg",
      "/bau/leistung-fassade.jpg",
      "/bau/ref-wohnzimmer.jpg",
    ],
  },
  farben: {
    dunkel: "#17263a",
    hell: "#ffffff",
    akzent: "#d0342c",
  },
  bau: malerInhalt,
} satisfies Branche;

export default maler;
