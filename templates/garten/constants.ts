/** Branchentypische Trust-Punkte für den Warum-Abschnitt (nicht kundenbezogen). */
export const WARUM_ITEMS = [
  {
    icon: "layers" as const,
    title: "Alles aus einer Hand",
    description:
      "Von der Planung bis zur Umsetzung: ein Ansprechpartner für Ihr gesamtes Projekt.",
    anchor: "1 Ansprechpartner",
    featured: true,
  },
  {
    icon: "map-pin" as const,
    title: "Regional verwurzelt",
    description:
      "Kurze Wege und schnelle Reaktionszeiten in Ihrer Region.",
    anchor: "Vor Ort",
    featured: false,
  },
  {
    icon: "shield-check" as const,
    title: "Qualität und Langlebigkeit",
    description:
      "Hochwertige Materialien und saubere Ausführung für Ergebnisse, die Jahrzehnte halten.",
    anchor: "Langfristig",
    featured: false,
  },
  {
    icon: "users" as const,
    title: "Persönliche Beratung",
    description:
      "Individuell auf Ihren Garten, Ihre Wünsche und Ihr Budget abgestimmt.",
    anchor: "Individuell",
    featured: false,
  },
] as const;

export const HERO_SLIDE_DURATION_MS = 7500;
export const HERO_FADE_DURATION_S = 0.85;

export const HERO_SLIDE_LABELS = [
  "Terrasse",
  "Pflaster",
  "Gartengestaltung",
] as const;

export const STANDARD_ABSCHNITTE = [
  "hero",
  "ueber",
  "warum",
  "leistungen",
  "ablauf",
  "galerie",
  "faq",
  "kontakt",
] as const;
