import Image from "next/image";
import { Section } from "@/templates/garten/ui/Section";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { Vorschau } from "@/lib/lead";

type GalerieProps = {
  data: Vorschau;
};

export function Galerie({ data }: GalerieProps) {
  const images = data.bilder.galerie;
  if (images.length === 0) return null;

  const [featured, ...rest] = images;

  return (
    <Section id="galerie" className="bg-[var(--farbe-flaeche)]">
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <Heading as="h2" className="text-3xl sm:text-4xl lg:text-5xl">
          Ausgewählte{" "}
          <span className="text-[var(--farbe-nebentext)]">Projekte</span>
        </Heading>
        <p className="mt-4 font-body text-base leading-relaxed text-[var(--farbe-nebentext)]">
          Ein Einblick in typische Arbeiten: hochwertige Umsetzung und
          langlebige Materialien.
        </p>
      </ScrollReveal>

      <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-12 lg:gap-5">
        <ScrollReveal className="col-span-2 lg:col-span-7 lg:row-span-2">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full lg:min-h-[480px]">
            <Image
              src={featured}
              alt={`Projektbeispiel von ${data.firma}`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </ScrollReveal>

        {rest.slice(0, 2).map((src, index) => (
          <ScrollReveal
            key={src}
            delay={0.08 + index * 0.06}
            className="col-span-1 lg:col-span-5"
          >
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-[232px]">
              <Image
                src={src}
                alt={`Projektbeispiel ${index + 2} von ${data.firma}`}
                fill
                sizes="(max-width: 1024px) 50vw, 42vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>
        ))}

        {rest.slice(2).map((src, index) => (
          <ScrollReveal
            key={src}
            delay={0.16 + index * 0.06}
            className="col-span-1 lg:col-span-6"
          >
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-[220px]">
              <Image
                src={src}
                alt={`Projektbeispiel ${index + 4} von ${data.firma}`}
                fill
                sizes="(max-width: 1024px) 50vw, 50vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-14 text-center">
        <a
          href="#kontakt"
          className="inline-flex items-center justify-center rounded-full border border-[var(--farbe-dunkel)]/20 px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-dunkel)] transition-colors duration-200 hover:border-[var(--farbe-dunkel)] hover:bg-[var(--farbe-dunkel)] hover:text-[var(--farbe-text-auf-dunkel)]"
        >
          Projekt besprechen
        </a>
      </ScrollReveal>
    </Section>
  );
}
