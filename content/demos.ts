import maler from "@/content/bau/maler";
import steuerberater from "@/content/beratung/steuerberater";
import gartenUndLandschaftsbau from "@/content/branchen/garten-und-landschaftsbau";
import demoBau from "@/content/leads/demo-bau";
import demoBeratung from "@/content/leads/demo-beratung";
import demoGarten from "@/content/leads/demo-garten";
import { mergeLead, type Familie, type Vorschau } from "@/lib/lead";

function demoFuer(
  familie: Familie,
  firma: string,
  claim: string,
  intro: string,
  leistungTitel: string,
  leistungText: string,
  farben: Vorschau["farben"],
): Vorschau {
  return {
    slug: `demo-${familie}`,
    familie,
    branche: `demo-${familie}`,
    firma,
    ort: "Hannover",
    telefon: "0511 0000000",
    farben,
    claim,
    intro,
    leistungen: [
      {
        titel: leistungTitel,
        text: leistungText,
      },
    ],
    ablauf: [
      {
        titel: "Erstgespräch",
        text: "Wir besprechen Ihr Anliegen und die nächsten Schritte.",
      },
      {
        titel: "Umsetzung",
        text: "Wir setzen die vereinbarten Leistungen zuverlässig um.",
      },
    ],
    faq: [
      {
        frage: "Wie erreiche ich Sie?",
        antwort:
          "Am einfachsten telefonisch oder über das Kontaktformular auf dieser Seite.",
      },
    ],
    bilder: {
      hero: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600",
      galerie: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      ],
    },
  };
}

/** Neutrale Demo-Inhalte pro Familie, nur für /demo/[familie] */
export const demoVorschaue: Record<Familie, Vorschau> = {
  garten: mergeLead(demoGarten, gartenUndLandschaftsbau),
  bau: mergeLead(demoBau, maler),
  technik: demoFuer(
    "technik",
    "Demo Technik",
    "Technik, die sitzt.",
    "Beispielseite für die Template-Familie Technik: Installation, Wartung und Service.",
    "Installation",
    "Planung und Einbau technischer Anlagen mit klarem Service danach.",
    { dunkel: "#0f172a", hell: "#f1f5f9", akzent: "#0e7490" },
  ),
  hausdienste: demoFuer(
    "hausdienste",
    "Demo Hausdienste",
    "Haus und Hof im Griff.",
    "Beispielseite für die Template-Familie Hausdienste: Reinigung, Hilfe und Alltagsservice.",
    "Hausreinigung",
    "Zuverlässige Reinigung und Betreuung von Wohnungen und Häusern.",
    { dunkel: "#1e293b", hell: "#f8fafc", akzent: "#2563eb" },
  ),
  betreuung: demoFuer(
    "betreuung",
    "Demo Betreuung",
    "Nähe, die spürbar ist.",
    "Beispielseite für die Template-Familie Betreuung: Pflege, Begleitung und Alltagsunterstützung.",
    "Alltagsbegleitung",
    "Persönliche Unterstützung im Alltag, verlässlich und auf Augenhöhe.",
    { dunkel: "#3b2f2f", hell: "#faf7f5", akzent: "#b45309" },
  ),
  beratung: mergeLead(demoBeratung, steuerberater),
  auto: demoFuer(
    "auto",
    "Demo Auto",
    "Alles rund ums Fahrzeug.",
    "Beispielseite für die Template-Familie Auto: Werkstatt, Pflege und Service.",
    "Inspektion",
    "Wartung und Prüfung Ihres Fahrzeugs nach Herstellerangaben.",
    { dunkel: "#111827", hell: "#f9fafb", akzent: "#dc2626" },
  ),
  erlebnis: demoFuer(
    "erlebnis",
    "Demo Erlebnis",
    "Momente, die bleiben.",
    "Beispielseite für die Template-Familie Erlebnis: Events, Freizeit und Gastlichkeit.",
    "Veranstaltungen",
    "Organisation und Durchführung von Events für private und geschäftliche Anlässe.",
    { dunkel: "#292524", hell: "#fafaf9", akzent: "#ca8a04" },
  ),
};

export function getDemoVorschau(familie: Familie): Vorschau {
  return demoVorschaue[familie];
}

export type DemoEintrag = {
  familie: Familie;
  name: string;
  pfad: string;
  branchen: string[];
  /** Eigene Gestaltung vorhanden (kein Platzhalter). */
  verfuegbar: boolean;
};

/** Übersicht für die Dev-Startseite; Reihenfolge wie in Template-Familien.md. */
export const demoListe: DemoEintrag[] = [
  {
    familie: "garten",
    name: "Garten und Außenanlagen",
    pfad: "/demo/garten",
    branchen: [
      "Garten- und Landschaftsbau",
      "Baumfällung und Baumpflege",
      "Pflasterarbeiten",
      "Zaunbau",
    ],
    verfuegbar: true,
  },
  {
    familie: "beratung",
    name: "Beratung und Verwaltung",
    pfad: "/demo/beratung",
    branchen: [
      "Steuerberater",
      "Hausverwaltung",
      "Immobilienmakler",
      "Bestatter",
    ],
    verfuegbar: true,
  },
  {
    familie: "bau",
    name: "Bau und Ausbau",
    pfad: "/demo/bau",
    branchen: [
      "Dachdecker",
      "Zimmerei",
      "Fensterbau",
      "Metallbau",
      "Malerbetrieb",
      "Fliesenleger",
      "Bodenleger",
      "Badsanierung",
      "Tischlerei",
    ],
    verfuegbar: true,
  },
  {
    familie: "technik",
    name: "Haustechnik und Energie",
    pfad: "/demo/technik",
    branchen: ["Sanitär und Heizung", "Elektriker", "Photovoltaik"],
    verfuegbar: false,
  },
  {
    familie: "hausdienste",
    name: "Hausdienste",
    pfad: "/demo/hausdienste",
    branchen: [
      "Gebäudereinigung",
      "Hausmeisterservice",
      "Umzug",
      "Entrümpelung",
      "Schädlingsbekämpfung",
    ],
    verfuegbar: false,
  },
  {
    familie: "betreuung",
    name: "Betreuung und Gesundheit",
    pfad: "/demo/betreuung",
    branchen: ["Pflegedienst", "Alltagshilfe", "Physiotherapie"],
    verfuegbar: false,
  },
  {
    familie: "auto",
    name: "Auto und Mobilität",
    pfad: "/demo/auto",
    branchen: ["Kfz-Werkstatt", "Autohändler", "Fahrschule"],
    verfuegbar: false,
  },
  {
    familie: "erlebnis",
    name: "Erlebnis und Genuss",
    pfad: "/demo/erlebnis",
    branchen: ["Catering", "Eventlocation", "Kosmetikstudio"],
    verfuegbar: false,
  },
];
