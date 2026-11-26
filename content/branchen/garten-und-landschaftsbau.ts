import type { Branche } from "@/lib/lead";

const gartenUndLandschaftsbau = {
  name: "garten-und-landschaftsbau",
  familie: "garten",
  claim: "Hochwertige, langlebige Außenanlagen mit handwerklichem Anspruch.",
  intro:
    "Wir stehen für handwerkliche Qualität, persönliche Beratung und Außenanlagen, die Jahrzehnte halten. Ob Terrasse, Pflasterarbeiten oder komplette Gartengestaltung: wir begleiten Sie von der ersten Idee bis zur fertigen Umsetzung.",
  leistungen: [
    {
      titel: "Pflasterarbeiten",
      text: "Einfahrten, Wege und Hofeinfahrten in präziser Verlegung. Sauber entwässert und so angelegt, dass Sie sie jahrelang nutzen können.",
      bild: "/garten/pflaster.jpg",
    },
    {
      titel: "Naturstein",
      text: "Mauern, Stufen und Einfassungen aus edlem Naturstein. Materialien, die zu Ihrem Grundstück und Ihrem Stil passen.",
      bild: "/garten/naturstein.jpg",
    },
    {
      titel: "Terrassen",
      text: "Holz- und Stein-Terrassen für entspannte Stunden im Freien. Stabil gebaut und auf Pflegeaufwand abgestimmt.",
      bild: "/garten/terrasse.jpg",
    },
    {
      titel: "Zäune und Sichtschutz",
      text: "Einfassungen und Sichtschutz, die funktional sind und formschön wirken. Passend zu Hauseingang, Garten und Nachbarschaft.",
      bild: "/garten/zaun.jpg",
    },
    {
      titel: "Teichbau",
      text: "Naturnahe Teiche und Wasserspiele für lebendige Gärten. Von der Planung bis zur Bepflanzung am Ufer.",
      bild: "/garten/teich.jpg",
    },
    {
      titel: "Pflanzungen und Pflege",
      text: "Stauden, Gehölze und Hecken, die zur Lage Ihres Grundstücks passen. Auf Wunsch auch regelmäßige Pflege und Saisonschnitt.",
      bild: "/garten/pflanzung.jpg",
    },
  ],
  ablauf: [
    {
      titel: "Beratung und Vor-Ort-Termin",
      text: "Wir besichtigen Ihren Garten, besprechen Ihre Wünsche und klären den Rahmen.",
    },
    {
      titel: "Planung und Angebot",
      text: "Sie erhalten ein transparentes Angebot mit klarer Planung und Materialauswahl.",
    },
    {
      titel: "Umsetzung",
      text: "Unser Team setzt Ihr Projekt termingerecht und sauber um, Schritt für Schritt.",
    },
    {
      titel: "Übergabe und Abnahme",
      text: "Gemeinsame Abnahme, Pflegehinweise und ein Garten, der begeistert.",
    },
  ],
  faq: [
    {
      frage: "Wie lange dauert eine typische Gartenneuanlage?",
      antwort:
        "Kleine Umgestaltungen sind oft in wenigen Tagen erledigt. Eine komplette Neuanlage mit Pflaster und Pflanzung braucht je nach Größe ein bis drei Wochen. Den genauen Zeitraum nennen wir Ihnen im Angebot.",
    },
    {
      frage: "Arbeiten Sie auch in Bestandsanlagen?",
      antwort:
        "Ja. Viele Aufträge betreffen die Erneuerung von Beeten, den Austausch von Platten oder die Neupflanzung vorhandener Flächen. Wir bauen auf dem auf, was schon da ist, soweit es sinnvoll ist.",
    },
    {
      frage: "Übernehmen Sie die Pflege nach der Fertigstellung?",
      antwort:
        "Auf Wunsch übernehmen wir die regelmäßige Pflege oder kommen zu Saisonterminen für Schnitt und Kontrolle. Das vereinbaren wir flexibel nach Ihrem Bedarf.",
    },
    {
      frage: "In welchem Umkreis sind Sie unterwegs?",
      antwort:
        "Wir sind schwerpunktmäßig in und um Hannover tätig. Ob Ihr Ort dazugehört, klären wir kurz per Telefon oder Nachricht.",
    },
  ],
  bilder: {
    hero: "/garten/hero-1.jpg",
    galerie: [
      "/garten/galerie-4.jpg",
      "/garten/hero-1.jpg",
      "/garten/galerie-2.jpg",
      "/garten/galerie-3.jpg",
      "/garten/galerie-5.jpg",
      "/garten/galerie-1.jpg",
    ],
  },
  farben: {
    dunkel: "#0c3221",
    hell: "#ffffff",
    akzent: "#4caf50",
  },
} satisfies Branche;

export default gartenUndLandschaftsbau;
