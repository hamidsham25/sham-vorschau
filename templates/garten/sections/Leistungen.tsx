import Image from "next/image";
import { IconArrowRight } from "@/templates/garten/icons";
import { Section } from "@/templates/garten/ui/Section";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { Vorschau } from "@/lib/lead";

type LeistungenProps = {
  data: Vorschau;
};

export function Leistungen({ data }: LeistungenProps) {
  return (
    <Section id="leistungen" className="bg-white">
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <Heading as="h2" className="text-3xl sm:text-4xl lg:text-5xl">
          Unsere{" "}
          <span className="text-[var(--farbe-nebentext)]">Leistungen</span>
        </Heading>
        <p className="mt-4 font-body text-base leading-relaxed text-[var(--farbe-nebentext)]">
          Von der Terrasse bis zum Teich: wir realisieren Ihre Wünsche mit
          Erfahrung und handwerklichem Anspruch.
        </p>
      </ScrollReveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {data.leistungen.map((leistung, index) => (
          <ScrollReveal key={leistung.titel} delay={index * 0.06}>
            <article className="group block">
              {leistung.bild ? (
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={leistung.bild}
                    alt={leistung.titel}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--farbe-dunkel)] shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-colors duration-200 group-hover:bg-[var(--farbe-akzent)] group-hover:text-[var(--farbe-auf-akzent)]">
                    <IconArrowRight
                      size={16}
                      className="transition-transform duration-500 ease-out group-hover:-rotate-45"
                    />
                  </span>
                </div>
              ) : null}

              <h3 className="heading mt-6 text-base text-[var(--farbe-dunkel)] sm:text-lg">
                {leistung.titel}
              </h3>
              <p className="mt-2.5 font-body text-sm leading-relaxed text-[var(--farbe-nebentext)]">
                {leistung.text}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-14 text-center">
        <a
          href="#kontakt"
          className="inline-flex items-center justify-center rounded-full border border-[var(--farbe-dunkel)]/20 px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-dunkel)] transition-colors duration-200 hover:border-[var(--farbe-dunkel)] hover:bg-[var(--farbe-dunkel)] hover:text-[var(--farbe-text-auf-dunkel)]"
        >
          Angebot anfragen
        </a>
      </ScrollReveal>
    </Section>
  );
}
