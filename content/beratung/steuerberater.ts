import type { Branche } from "@/lib/lead";

/**
 * Branchen-Paket Steuerberater für die Familie Beratung / Kanzlei.
 * Theme: kanzleirot. Inhalte angelehnt an die Design-Referenz.
 */
const steuerberater = {
  name: "steuerberater",
  familie: "beratung",
  claim: "Steuern mit Klarheit, Erfahrung und Vertrauen.",
  intro:
    "Wir begleiten Unternehmen, Selbstständige und Privatpersonen persönlich und digital über DATEV.",
  leistungen: [
    {
      titel: "Finanzbuchhaltung",
      text: "Digitale Buchhaltung über DATEV, monatlich und termingerecht.",
      bild: "/beratung/leistung-buchhaltung.jpg",
    },
    {
      titel: "Jahresabschluss",
      text: "Bilanz, Gewinnermittlung und Steuererklärungen aus einer Hand.",
      bild: "/beratung/leistung-jahresabschluss.jpg",
    },
    {
      titel: "Lohnabrechnung",
      text: "Gehälter, Meldungen und Bescheinigungen für Ihre Mitarbeitenden.",
      bild: "/beratung/leistung-lohn.jpg",
    },
  ],
  ablauf: [
    {
      titel: "Erstgespräch",
      text: "Wir klären Ihren Bedarf und den sinnvollen nächsten Schritt.",
    },
    {
      titel: "Übergabe",
      text: "Wir übernehmen Unterlagen und Formalitäten von Ihrer bisherigen Kanzlei.",
    },
    {
      titel: "Laufende Betreuung",
      text: "Feste Ansprechpartner, digitale Belege und termingerechte Auswertungen.",
    },
  ],
  faq: [
    {
      frage: "Was kostet ein Steuerberater?",
      antwort:
        "Die Vergütung richtet sich nach der Steuerberatervergütungsverordnung (StBVV). Im Erstgespräch nennen wir Ihnen einen klaren Rahmen.",
    },
    {
      frage: "Wie funktioniert der Wechsel zu Ihnen?",
      antwort:
        "Wir übernehmen die Unterlagen von Ihrer bisherigen Kanzlei und kümmern uns um alle Formalitäten.",
    },
    {
      frage: "Arbeiten Sie digital?",
      antwort:
        "Ja, Belege laden Sie bequem über DATEV Unternehmen online hoch.",
    },
  ],
  bilder: {
    hero: "/beratung/hero-skyline-v3.jpg",
    galerie: [],
  },
  farben: {
    dunkel: "#16191d",
    hell: "#ffffff",
    akzent: "#9e1b1e",
  },
  beratung: {
    theme: "kanzleirot",
    logoKuerzel: "MK",
    untertitel: "Steuerberatung",
    oeffnungszeiten: "Mo bis Do 8 bis 17 Uhr, Fr 8 bis 14 Uhr",
    heroEyebrow: "Steuerberatung in Hannover seit 1998",
    heroTrust: {
      avatars: [
        { initialen: "AM", bild: "/beratung/team-anna-v7.jpg" },
        { initialen: "JK", bild: "/beratung/team-jonas-v4.jpg" },
      ],
      zeile: "Über 800 Mandanten",
      unterzeile: "vertrauen uns",
    },
    stats: [
      { wert: "25", accent: "+", label: "Jahre am Markt" },
      { wert: "800", accent: "+", label: "Mandanten" },
      { wert: "14", label: "Mitarbeitende" },
      { wert: "4,9", label: "Google-Bewertung" },
    ],
    aboutEyebrow: "Über die Kanzlei",
    aboutTitel: "Persönlich beraten, digital organisiert.",
    aboutLead:
      "Seit über 25 Jahren betreuen wir Mandanten in Hannover und der Region. Inhabergeführt, mit festen Ansprechpartnern und kurzen Wegen.",
    aboutText:
      "Unsere Schwerpunkte sind mittelständische Unternehmen, Heilberufe und Existenzgründer. Belege, Auswertungen und Termine laufen digital über DATEV, das Gespräch bleibt persönlich.",
    aboutBild: "/beratung/about.jpg",
    trustBar: [
      {
        label: "Mitglied",
        value: "Steuerberaterkammer Niedersachsen",
      },
      { label: "Partner", value: "DATEV eG" },
      {
        label: "Google",
        value: "4,9 von 5",
        stars: true,
      },
      { label: "Seit", value: "1998 in Hannover" },
    ],
    team: [
      {
        name: "Anna Müller",
        rolle: "Steuerberaterin, Partnerin",
        meta: "Fachberaterin für Unternehmensnachfolge",
        initialen: "AM",
        bild: "/beratung/team-anna-v7.jpg",
      },
      {
        name: "Jonas Krüger",
        rolle: "Steuerberater",
        meta: "Schwerpunkt Heilberufe",
        initialen: "JK",
        bild: "/beratung/team-jonas-v4.jpg",
      },
    ],
    career: {
      titel: "Karriere",
      text: "Verstärken Sie unser Team und wachsen Sie in einer modernen, digitalen Kanzlei.",
      stellen: [
        { titel: "Steuerfachangestellte (m/w/d)", href: "#kontakt" },
        { titel: "Ausbildung (m/w/d)", href: "#kontakt" },
        { titel: "Steuerberater (m/w/d)", href: "#kontakt" },
      ],
    },
    ctaEyebrow: "Ihr nächster Schritt",
    ctaTitel: "Lernen wir uns kennen.",
    ctaText:
      "Im kostenlosen Erstgespräch klären wir, wie wir Sie unterstützen können. Auch beim Wechsel Ihres Steuerberaters.",
    ctaBild: "/beratung/cta-v2.jpg",
    footerText:
      "Steuerberatung für Unternehmen und Privatpersonen in Hannover.",
  },
} satisfies Branche;

export default steuerberater;
