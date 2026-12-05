import type { Lead } from "@/lib/lead";

/**
 * Beispiel-Lead für die Beratungs-Demo unter /demo/beratung.
 * Nicht in content/leads/index.ts registrieren (kein /[slug]).
 */
const demoBeratung = {
  slug: "demo-beratung",
  familie: "beratung",
  branche: "steuerberater",
  firma: "Müller & Kollegen",
  ort: "Hannover",
  adresse: "Musterstraße 12, 30159 Hannover",
  telefon: "0511 123 456 0",
  email: "kanzlei@mueller-kollegen.de",
  abschnitte: [
    "hero",
    "stats",
    "about",
    "services",
    "trust",
    "team",
    "faq",
    "cta",
    "kontakt",
  ],
} satisfies Lead;

export default demoBeratung;
