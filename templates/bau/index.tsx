import type { CSSProperties } from "react";
import { Archivo } from "next/font/google";
import { About } from "@/components/bau/About";
import { BeforeAfter } from "@/components/bau/BeforeAfter";
import { Career } from "@/components/bau/Career";
import { ContactForm } from "@/components/bau/ContactForm";
import { Faq } from "@/components/bau/Faq";
import { Footer } from "@/components/bau/Footer";
import { Header } from "@/components/bau/Header";
import { Hero } from "@/components/bau/Hero";
import { MobileBar } from "@/components/bau/MobileBar";
import { NotdienstBar } from "@/components/bau/NotdienstBar";
import { References } from "@/components/bau/References";
import { Reviews } from "@/components/bau/Reviews";
import { ServiceAreaMap } from "@/components/bau/ServiceAreaMap";
import { Services } from "@/components/bau/Services";
import { Steps } from "@/components/bau/Steps";
import { TrustBar } from "@/components/bau/TrustBar";
import type { BauInhalt } from "@/content/bau/types";
import type { Vorschau } from "@/lib/lead";
import "@/design/bau/tokens.css";
import "@/design/bau/bau.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export type BauTemplateProps = {
  data: Vorschau;
  vorschauHinweis?: boolean;
};

function customAccentStyle(
  customAccent: BauInhalt["theme"]["customAccent"],
): CSSProperties | undefined {
  if (!customAccent) return undefined;
  return customAccent as CSSProperties;
}

export function BauTemplate({
  data,
  vorschauHinweis = true,
}: BauTemplateProps) {
  const content = data.bau;
  if (!content) {
    return null;
  }

  const { firma, theme, module } = content;

  return (
    <div
      id="top"
      className={`bau ${archivo.variable}`}
      data-base={theme.base}
      data-accent={theme.accent}
      data-ton={theme.ton}
      style={customAccentStyle(theme.customAccent)}
    >
      {module?.notdienst ? (
        <NotdienstBar
          notdienst={module.notdienst}
          telefon={firma.telefon}
        />
      ) : null}

      <Header firma={firma} nav={content.nav} />

      <main>
        <Hero hero={content.hero} />
        <TrustBar items={content.trust} />
        <Services
          titel={content.leistungenTitel}
          aside={content.leistungenAside}
          leistungen={content.leistungen}
        />
        <References
          titel={content.referenzenTitel}
          aside={content.referenzenAside}
          referenzen={content.referenzen}
        />
        {module?.vorherNachher ? (
          <BeforeAfter data={module.vorherNachher} />
        ) : null}
        <About ueber={content.ueber} />
        <Steps titel={content.ablaufTitel} schritte={content.ablauf} />
        <Reviews bewertungen={content.bewertungen} />
        <ServiceAreaMap einsatzgebiet={content.einsatzgebiet} />
        <Career karriere={content.karriere} firma={firma} />
        <Faq titel={content.faqTitel} eintraege={content.faq} />
        <ContactForm firma={firma} kontakt={content.kontakt} />
      </main>

      <Footer content={content} vorschauHinweis={vorschauHinweis} />
      <MobileBar firma={firma} />
    </div>
  );
}
