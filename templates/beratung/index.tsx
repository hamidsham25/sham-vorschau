import type { ReactNode } from "react";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { About } from "@/components/kanzlei/About";
import { ContactPanel } from "@/components/kanzlei/ContactPanel";
import { CtaBand } from "@/components/kanzlei/CtaBand";
import { Faq } from "@/components/kanzlei/Faq";
import { Footer } from "@/components/kanzlei/Footer";
import { Header } from "@/components/kanzlei/Header";
import { Hero } from "@/components/kanzlei/Hero";
import { Services } from "@/components/kanzlei/Services";
import { StatRow } from "@/components/kanzlei/StatRow";
import { Team } from "@/components/kanzlei/Team";
import { Topbar } from "@/components/kanzlei/Topbar";
import { TrustBar } from "@/components/kanzlei/TrustBar";
import type { Vorschau } from "@/lib/lead";
import "@/design/kanzlei/tokens.css";
import "@/design/kanzlei/kanzlei.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

export type BeratungTemplateProps = {
  data: Vorschau;
  vorschauHinweis?: boolean;
};

const STANDARD_ABSCHNITTE = [
  "hero",
  "stats",
  "about",
  "services",
  "trust",
  "team",
  "faq",
  "cta",
  "kontakt",
] as const;

const ABSCHNITT_KOMPONENTEN: Record<
  string,
  (props: { data: Vorschau }) => ReactNode
> = {
  hero: Hero,
  stats: StatRow,
  about: About,
  services: Services,
  trust: TrustBar,
  team: Team,
  faq: Faq,
  cta: CtaBand,
  kontakt: ContactPanel,
};

const NAV_LINKS = [
  { label: "Kanzlei", href: "#kanzlei" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Team", href: "#team" },
  { label: "Karriere", href: "#karriere" },
  { label: "Kontakt", href: "#kontakt" },
] as const;

export function BeratungTemplate({
  data,
  vorschauHinweis = true,
}: BeratungTemplateProps) {
  const reihenfolge = data.abschnitte ?? [...STANDARD_ABSCHNITTE];
  const theme = data.beratung?.theme ?? "kanzleirot";
  const b = data.beratung;
  const navLinks = b?.career
    ? [...NAV_LINKS]
    : NAV_LINKS.filter((link) => link.href !== "#karriere");

  return (
    <div
      id="top"
      className={`kanzlei ${sourceSerif.variable} ${ibmPlexSans.variable}`}
      data-theme={theme}
    >
      <a className="k-skip" href="#inhalt">
        Zum Inhalt springen
      </a>
      <Topbar data={data} />
      {b ? (
        <Header
          firma={data.firma}
          logoKuerzel={b.logoKuerzel}
          untertitel={b.untertitel}
          navLinks={navLinks}
        />
      ) : null}
      <main id="inhalt">
        {/* Sentinel am Hero-Anfang: außerhalb von .k-hero, damit IO zuverlässig feuert */}
        <div id="k-hero-sentinel" className="k-hero__sentinel" aria-hidden="true" />
        {reihenfolge.map((id) => {
          const Komponente = ABSCHNITT_KOMPONENTEN[id];
          if (!Komponente) return null;
          return <Komponente key={id} data={data} />;
        })}
      </main>
      <Footer data={data} vorschauHinweis={vorschauHinweis} />
    </div>
  );
}
