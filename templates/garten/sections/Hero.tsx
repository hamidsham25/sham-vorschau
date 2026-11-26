"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  HERO_FADE_DURATION_S,
  HERO_SLIDE_DURATION_MS,
  HERO_SLIDE_LABELS,
} from "@/templates/garten/constants";
import { HeroSliderIndicator } from "@/templates/garten/sections/HeroSliderIndicator";
import { HeroTrustCard } from "@/templates/garten/sections/HeroTrustCard";
import { Container } from "@/templates/garten/ui/Container";
import type { Vorschau } from "@/lib/lead";

type HeroProps = {
  data: Vorschau;
};

function buildSlides(data: Vorschau) {
  const unique: string[] = [];
  for (const src of [data.bilder.hero, ...data.bilder.galerie]) {
    if (src && !unique.includes(src)) unique.push(src);
    if (unique.length >= 3) break;
  }

  return unique.map((src, index) => ({
    src,
    alt: `${data.firma}: ${HERO_SLIDE_LABELS[index] ?? "Gartenprojekt"}`,
    label: HERO_SLIDE_LABELS[index] ?? `Motiv ${index + 1}`,
  }));
}

export function Hero({ data }: HeroProps) {
  const slides = useMemo(() => buildSlides(data), [data]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
    setCycleKey((current) => current + 1);
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
      setCycleKey((current) => current + 1);
    }, HERO_SLIDE_DURATION_MS);

    return () => window.clearInterval(interval);
  }, [cycleKey, slides.length]);

  const slideDuration = prefersReducedMotion ? 0 : HERO_SLIDE_DURATION_MS / 1000;
  const fadeDuration = prefersReducedMotion ? 0 : HERO_FADE_DURATION_S;
  const slideLabels = slides.map((slide) => slide.label);
  const region = data.einzugsgebiet ?? data.ort;

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative min-h-[90vh] overflow-hidden lg:min-h-screen"
    >
      <div className="absolute inset-0 bg-black">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: fadeDuration, ease: "easeInOut" }}
          >
            <motion.div
              key={`zoom-${cycleKey}`}
              className="relative h-full w-full"
              initial={{ scale: 1 }}
              animate={{
                scale: hasMounted && !prefersReducedMotion ? 1.1 : 1,
              }}
              transition={{ duration: slideDuration, ease: "linear" }}
            >
              <Image
                src={slides[activeIndex]?.src ?? data.bilder.hero}
                alt={slides[activeIndex]?.alt ?? data.firma}
                fill
                priority={activeIndex === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-black/85 via-black/45 to-black/10"
      />

      <Container className="relative z-10 flex min-h-[90vh] flex-col justify-between py-28 lg:min-h-screen lg:py-32">
        <div className="flex flex-1 items-center">
          <div className="max-w-2xl">
            <p className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-base">
              {data.firma}
            </p>
            <h1 className="heading text-4xl text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Gestalten wir
              <br />
              Ihren Garten
              <br />
              <span className="text-white/60">neu</span>
            </h1>

            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-white/80 sm:text-lg">
              {data.claim} Individuell für Ihren Garten in {region}.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center rounded-full bg-[var(--farbe-akzent)] px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-auf-akzent)] transition-colors duration-200 hover:bg-[var(--farbe-akzent-hover)]"
              >
                Angebot anfragen
              </a>
              <a
                href="#leistungen"
                className="inline-flex items-center justify-center rounded-full border border-white/80 px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
              >
                Leistungen entdecken
              </a>
            </div>

            <HeroTrustCard
              data={data}
              className="mt-10 max-w-xs sm:max-w-sm lg:hidden"
            />
          </div>
        </div>

        <div className="relative mt-12 lg:mt-0">
          {slides.length > 1 ? (
            <HeroSliderIndicator
              slideCount={slides.length}
              labels={slideLabels}
              activeIndex={activeIndex}
              cycleKey={cycleKey}
              durationMs={HERO_SLIDE_DURATION_MS}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={goToSlide}
            />
          ) : null}

          <HeroTrustCard
            data={data}
            className="absolute right-0 bottom-0 hidden w-64 lg:block xl:w-72"
          />
        </div>
      </Container>
    </section>
  );
}
