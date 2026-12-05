import type { Lead } from "@/lib/lead";

/**
 * Beispiel-Lead für die Bau-Demo unter /demo/bau.
 * Nicht in content/leads/index.ts registrieren (kein /[slug]).
 */
const demoBau = {
  slug: "demo-bau",
  familie: "bau",
  branche: "maler",
  firma: "Malerbetrieb Brandt",
  ort: "Langenhagen",
  adresse: "Walsroder Straße 1, 30851 Langenhagen",
  telefon: "0511 123 456 0",
  whatsapp: "0170 123 456 7",
  email: "info@maler-brandt.de",
} satisfies Lead;

export default demoBau;
