/** Typen für die Template-Familie Bau und Ausbau. */

export type BauBase = "tiefblau" | "anthrazit";
export type BauAccent = "rot" | "orange" | "gelb" | "blau" | "gruen";
export type BauTon = "mittel" | "rau" | "edel";

/** Sechs Akzent-Tokens, wenn das Kundenlogo keinem Preset entspricht. */
export type BauCustomAccent = {
  "--accent-600": string;
  "--accent-700": string;
  "--accent-50": string;
  "--accent-text": string;
  "--accent-on-dark": string;
  "--on-accent": string;
};

export type BauTheme = {
  base: BauBase;
  accent: BauAccent;
  ton: BauTon;
  customAccent?: BauCustomAccent;
};

export type BauFirma = {
  name: string;
  logoText: string;
  unterzeile: string;
  logoKuerzel: string;
  telefon: string;
  whatsapp: string;
  email: string;
  adresse: {
    strasse: string;
    plz: string;
    ort: string;
  };
  zeiten: string[];
};

export type BauHero = {
  label: string;
  titel: string;
  lead: string;
  /** Optional: Bildpfad. Ohne Bild bleibt die dunkle Platzfläche. */
  bild?: string;
  video?: string;
  verfuegbarkeit?: string;
  bewertungsZeile: string;
  antwortZeit: string;
};

export type BauTrustItem = {
  wert: string;
  text: string;
};

export type BauLeistung = {
  nummer: string;
  titel: string;
  text: string;
  bildLabel: string;
  bild?: string;
};

export type BauReferenz = {
  titel: string;
  ort: string;
  jahr: string;
  bildLabel: string;
  bild?: string;
  wide?: boolean;
};

export type BauNotdienst = {
  text: string;
  telefonLabel: string;
};

export type BauVorherNachher = {
  label: string;
  titel: string;
  aside: string;
  vorherLabel: string;
  nachherLabel: string;
  vorherBild?: string;
  nachherBild?: string;
};

export type BauModule = {
  notdienst?: BauNotdienst;
  vorherNachher?: BauVorherNachher;
};

export type BauUeber = {
  label: string;
  titel: string;
  lead: string;
  fakten: string[];
  zitat: string;
  zitatAutor: string;
  bildLabel: string;
  bild?: string;
};

export type BauAblaufSchritt = {
  titel: string;
  text: string;
};

export type BauBewertung = {
  name: string;
  meta: string;
  text: string;
  sterne: number;
};

export type BauBewertungen = {
  schnitt: string;
  anzahl: number;
  googleLink: string;
  titel: string;
  eintraege: BauBewertung[];
};

export type BauOrt = {
  name: string;
  lat: number;
  lng: number;
  projekte: number;
  zuletzt: string;
  sitz?: boolean;
};

export type BauEinsatzgebiet = {
  sitz: { name: string; lat: number; lng: number };
  ringeKm: number[];
  orte: BauOrt[];
};

export type BauStelle = {
  titel: string;
  meta: string;
  href: string;
};

export type BauKarriere = {
  label: string;
  titel: string;
  lead: string;
  vorteile: string[];
  stellen: BauStelle[];
  hinweis: string;
  ctaPrimary: string;
  ctaWhatsApp: string;
};

export type BauFaq = {
  frage: string;
  antwort: string;
};

export type BauKontakt = {
  label: string;
  titel: string;
  aside: string;
  leistungChips: string[];
  antwortversprechen: string;
  antwortversprechenDetail: string;
};

export type BauInhalt = {
  firma: BauFirma;
  theme: BauTheme;
  hero: BauHero;
  trust: BauTrustItem[];
  leistungenTitel: string;
  leistungenAside: string;
  leistungen: BauLeistung[];
  referenzenTitel: string;
  referenzenAside: string;
  referenzen: BauReferenz[];
  module?: BauModule;
  ueber: BauUeber;
  ablaufTitel: string;
  ablauf: BauAblaufSchritt[];
  bewertungen: BauBewertungen;
  einsatzgebiet: BauEinsatzgebiet;
  karriere: BauKarriere;
  faqTitel: string;
  faq: BauFaq[];
  kontakt: BauKontakt;
  footerText: string;
  nav: { label: string; href: string }[];
};
