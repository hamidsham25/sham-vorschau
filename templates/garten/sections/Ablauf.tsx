"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { IconArrowRight } from "@/templates/garten/icons";
import { Container } from "@/templates/garten/ui/Container";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { AblaufSchritt, Vorschau } from "@/lib/lead";

type AblaufProps = {
  data: Vorschau;
};

const STEP_STAGGER = 0.12;
const DIVIDER_DURATION = 0.55;

function ProcessStep({
  step,
  index,
  isInView,
  prefersReducedMotion,
}: {
  step: AblaufSchritt;
  index: number;
  isInView: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const delay = prefersReducedMotion ? 0 : index * STEP_STAGGER;
  const number = String(index + 1).padStart(2, "0");

  return (
    <div>
      {index > 0 ? (
        <div aria-hidden className="h-px overflow-hidden bg-white/10">
          <motion.div
            className="h-full w-full origin-left bg-[var(--farbe-akzent)]/70"
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            animate={
              isInView
                ? { scaleX: 1 }
                : { scaleX: prefersReducedMotion ? 1 : 0 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : DIVIDER_DURATION,
              delay: prefersReducedMotion ? 0 : delay,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          />
        </div>
      ) : null}

      <motion.article
        className={`group grid grid-cols-[1fr_auto] items-center gap-x-6 sm:gap-x-8 ${
          index === 0 ? "pb-6 pt-0 lg:pb-7" : "py-6 lg:py-7"
        }`}
        initial={{
          opacity: prefersReducedMotion ? 1 : 0,
          y: prefersReducedMotion ? 0 : 18,
        }}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : {
                opacity: prefersReducedMotion ? 1 : 0,
                y: prefersReducedMotion ? 0 : 18,
              }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.5,
          delay,
          ease: "easeOut",
        }}
      >
        <div className="min-w-0">
          <h3 className="heading text-base text-white sm:text-lg">
            {step.titel}
          </h3>
          <p className="mt-2.5 max-w-lg font-body text-sm leading-relaxed text-white/60 sm:text-base">
            {step.text}
          </p>
        </div>

        <span
          aria-hidden
          className="shrink-0 select-none font-heading text-[4.5rem] font-bold leading-none text-white/[0.08] transition-colors duration-200 ease-out group-hover:text-white/[0.12] sm:text-[5.5rem] lg:text-[6rem]"
        >
          {number}
        </span>
      </motion.article>
    </div>
  );
}

export function Ablauf({ data }: AblaufProps) {
  const stepsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepsRef, { once: true, margin: "-8% 0px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="ablauf"
      className="bg-[var(--farbe-dunkel)] py-20 text-[var(--farbe-text-auf-dunkel)] lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 xl:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal>
              <Heading
                as="h2"
                className="text-4xl text-[var(--farbe-text-auf-dunkel)] sm:text-5xl lg:text-5xl"
              >
                So arbeiten wir
              </Heading>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <p className="mt-5 max-w-md font-body text-base leading-relaxed text-[var(--farbe-text-auf-dunkel)]/70 sm:text-lg">
                Transparent, strukturiert und mit klarem Ablauf: von der ersten
                Idee bis zur fertigen Außenanlage.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.16}>
              <a
                href="#kontakt"
                className="mt-10 inline-flex items-center gap-3 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-akzent)] transition-colors duration-200 hover:text-white sm:text-base"
              >
                <IconArrowRight size={18} />
                Kontakt aufnehmen
              </a>
            </ScrollReveal>
          </div>

          <div ref={stepsRef} className="min-w-0">
            {data.ablauf.map((step, index) => (
              <ProcessStep
                key={step.titel}
                step={step}
                index={index}
                isInView={isInView}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
