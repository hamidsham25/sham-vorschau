import Image from "next/image";
import { Section } from "@/templates/garten/ui/Section";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { Vorschau } from "@/lib/lead";

type UeberProps = {
  data: Vorschau;
};

const imageFrameClass =
  "relative aspect-square w-full overflow-hidden rounded-3xl sm:rounded-[2rem]";

function AboutImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={imageFrameClass}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 85vw, 400px"
        className="object-cover"
      />
    </div>
  );
}

export function Ueber({ data }: UeberProps) {
  const portrait =
    data.bilder.galerie[0] ?? data.bilder.hero;
  const landscape =
    data.bilder.galerie[1] ?? data.bilder.galerie[0] ?? data.bilder.hero;
  const paragraphs = data.intro
    .split(/(?<=\.)\s+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 2);

  return (
    <Section id="ueber" className="bg-white">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-8 lg:gap-x-14">
        <div className="flex flex-col gap-6 lg:gap-8">
          <ScrollReveal>
            <Heading as="h2" className="text-3xl sm:text-4xl lg:text-5xl">
              Partner für{" "}
              <span className="text-[var(--farbe-nebentext)]">Ihren</span>
              <br />
              Garten
            </Heading>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="w-full">
            <AboutImage
              src={portrait}
              alt={`Gartenarbeit von ${data.firma}`}
            />
          </ScrollReveal>
        </div>

        <div className="flex flex-col gap-6 lg:gap-8">
          <ScrollReveal delay={0.06} className="w-full">
            <AboutImage
              src={landscape}
              alt={`Außenanlage von ${data.firma}`}
            />
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="w-full">
            <div className="space-y-4">
              {paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-base leading-relaxed text-[var(--farbe-nebentext)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <a
              href="#kontakt"
              className="mt-6 inline-block font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-akzent-text)] underline decoration-[var(--farbe-akzent)] decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-[var(--farbe-dunkel)] hover:decoration-[var(--farbe-dunkel)]"
            >
              Mehr erfahren
            </a>
          </ScrollReveal>
        </div>
      </div>
    </Section>
  );
}
