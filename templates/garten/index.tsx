import type { ReactNode } from "react";
import { Familjen_Grotesk, Inter } from "next/font/google";
import { farbenAlsCssVars } from "@/lib/farben";
import type { Vorschau } from "@/lib/lead";
import { STANDARD_ABSCHNITTE } from "@/templates/garten/constants";
import { Footer } from "@/templates/garten/layout/Footer";
import { Header } from "@/templates/garten/layout/Header";
import { Ablauf } from "@/templates/garten/sections/Ablauf";
import { Faq } from "@/templates/garten/sections/Faq";
import { Galerie } from "@/templates/garten/sections/Galerie";
import { Hero } from "@/templates/garten/sections/Hero";
import { Kontakt } from "@/templates/garten/sections/Kontakt";
import { Leistungen } from "@/templates/garten/sections/Leistungen";
import { Ueber } from "@/templates/garten/sections/Ueber";
import { Warum } from "@/templates/garten/sections/Warum";
import "@/templates/garten/garten.css";
import "@/templates/garten/garten-formular.css";

const fontHeading = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-garten-heading",
  display: "swap",
});

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-garten-body",
  display: "swap",
});

export type GartenTemplateProps = {
  data: Vorschau;
  vorschauHinweis?: boolean;
};

const ABSCHNITT_KOMPONENTEN: Record<
  string,
  (props: { data: Vorschau }) => ReactNode
> = {
  hero: Hero,
  ueber: Ueber,
  warum: Warum,
  leistungen: Leistungen,
  ablauf: Ablauf,
  galerie: Galerie,
  faq: Faq,
  kontakt: Kontakt,
};

/** Primäre Nav-Punkte wie im Galabau-Original (nicht jeder Abschnitt). */
const NAV_PRIORITY = ["ueber", "leistungen", "galerie", "kontakt"] as const;

const NAV_LABELS: Record<string, string> = {
  ueber: "Über uns",
  leistungen: "Leistungen",
  galerie: "Projekte",
  kontakt: "Kontakt",
};

function navLinksFromAbschnitte(abschnitte: string[]) {
  const sichtbar = new Set(abschnitte);
  return NAV_PRIORITY.filter((id) => sichtbar.has(id)).map((id) => ({
    label: NAV_LABELS[id],
    href: `#${id}`,
  }));
}

export function GartenTemplate({
  data,
  vorschauHinweis = true,
}: GartenTemplateProps) {
  const reihenfolge = data.abschnitte ?? [...STANDARD_ABSCHNITTE];
  const stil = farbenAlsCssVars(data.farben);
  const navLinks = navLinksFromAbschnitte(reihenfolge);

  return (
    <div
      id="top"
      className={`garten-root ${fontHeading.variable} ${fontBody.variable} min-h-full`}
      style={stil}
    >
      <Header data={data} navLinks={navLinks} />
      <main>
        {reihenfolge.map((id) => {
          const Komponente = ABSCHNITT_KOMPONENTEN[id];
          if (!Komponente) return null;
          return <Komponente key={id} data={data} />;
        })}
      </main>
      <Footer
        data={data}
        navLinks={navLinks}
        vorschauHinweis={vorschauHinweis}
      />
    </div>
  );
}
