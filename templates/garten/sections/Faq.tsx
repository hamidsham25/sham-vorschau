"use client";

import { useState } from "react";
import { IconChevron } from "@/templates/garten/icons";
import { Section } from "@/templates/garten/ui/Section";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { Vorschau } from "@/lib/lead";

type FaqProps = {
  data: Vorschau;
};

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (data.faq.length === 0) return null;

  return (
    <Section id="faq" className="bg-white">
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <Heading as="h2" className="text-3xl sm:text-4xl lg:text-5xl">
          Häufige{" "}
          <span className="text-[var(--farbe-nebentext)]">Fragen</span>
        </Heading>
        <p className="mt-4 font-body text-base leading-relaxed text-[var(--farbe-nebentext)]">
          Kurze Antworten auf das, was Kundinnen und Kunden vor dem ersten
          Gespräch oft wissen möchten.
        </p>
      </ScrollReveal>

      <div className="mx-auto mt-14 max-w-3xl space-y-3">
        {data.faq.map((eintrag, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <ScrollReveal key={eintrag.frage} delay={index * 0.05}>
              <div className="overflow-hidden rounded-2xl border border-[var(--farbe-linie)] bg-[var(--farbe-flaeche)]">
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenIndex((current) =>
                      current === index ? null : index,
                    )
                  }
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-dunkel)] sm:text-base">
                    {eintrag.frage}
                  </span>
                  <IconChevron
                    size={20}
                    className={`shrink-0 text-[var(--farbe-akzent)] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-[var(--farbe-linie)] px-5 pb-5 pt-3 sm:px-6 sm:pb-6"
                >
                  <p className="font-body text-sm leading-relaxed text-[var(--farbe-nebentext)] sm:text-base">
                    {eintrag.antwort}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </Section>
  );
}
