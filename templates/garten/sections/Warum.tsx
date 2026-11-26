"use client";

import type { ComponentType } from "react";
import { WARUM_ITEMS } from "@/templates/garten/constants";
import {
  IconLayers,
  IconMapPin,
  IconShieldCheck,
  IconUsers,
} from "@/templates/garten/icons";
import { Container } from "@/templates/garten/ui/Container";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { Vorschau } from "@/lib/lead";

type WarumProps = {
  data: Vorschau;
};

const iconMap = {
  layers: IconLayers,
  "map-pin": IconMapPin,
  "shield-check": IconShieldCheck,
  users: IconUsers,
} as const;

function IconBadge({
  Icon,
  featured = false,
}: {
  Icon: ComponentType<{ size?: number; className?: string }>;
  featured?: boolean;
}) {
  return (
    <div
      className={
        featured
          ? "flex h-20 w-20 items-center justify-center rounded-full bg-white text-[var(--farbe-akzent)] shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          : "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--farbe-akzent)] text-[var(--farbe-auf-akzent)] shadow-[0_4px_20px_rgba(0,0,0,0.18)]"
      }
    >
      <Icon size={featured ? 36 : 26} />
    </div>
  );
}

function FeaturedCard({
  item,
  Icon,
  region,
}: {
  item: (typeof WARUM_ITEMS)[number];
  Icon: ComponentType<{ size?: number; className?: string }>;
  region: string;
}) {
  const description =
    item.icon === "map-pin"
      ? `Für ${region}: kurze Wege und schnelle Reaktionszeiten.`
      : item.description;

  return (
    <article className="flex h-full flex-col justify-between rounded-3xl bg-[var(--farbe-akzent)] p-8 text-[var(--farbe-auf-akzent)] sm:p-10 lg:min-h-[420px] lg:p-12">
      <div>
        <IconBadge Icon={Icon} featured />

        <p className="mt-8 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[var(--farbe-auf-akzent)]/75">
          {item.anchor}
        </p>

        <h3 className="heading mt-3 text-2xl text-[var(--farbe-auf-akzent)] sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-4 max-w-sm font-body text-base leading-relaxed text-[var(--farbe-auf-akzent)]/85">
          {description}
        </p>
      </div>

      <p className="mt-10 font-heading text-[5rem] font-bold leading-none text-[var(--farbe-auf-akzent)]/[0.12] sm:text-[6rem]">
        01
      </p>
    </article>
  );
}

function SecondaryCard({
  item,
  Icon,
  index,
  region,
}: {
  item: (typeof WARUM_ITEMS)[number];
  Icon: ComponentType<{ size?: number; className?: string }>;
  index: number;
  region: string;
}) {
  const description =
    item.icon === "map-pin"
      ? `Für ${region}: kurze Wege und schnelle Reaktionszeiten.`
      : item.description;

  return (
    <article className="group flex gap-5 rounded-2xl border border-white/12 bg-white/[0.06] p-6 transition-colors duration-200 ease-out hover:border-white/20 hover:bg-white/[0.1] sm:gap-6 sm:p-7">
      <IconBadge Icon={Icon} />

      <div className="min-w-0 flex-1">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[var(--farbe-akzent)]">
          {item.anchor}
        </p>
        <h3 className="heading mt-2 text-base text-white sm:text-lg">
          {item.title}
        </h3>
        <p className="mt-2.5 font-body text-sm leading-relaxed text-white/65 sm:text-base">
          {description}
        </p>
      </div>

      <span
        aria-hidden
        className="hidden shrink-0 select-none font-heading text-3xl font-bold leading-none text-white/[0.08] transition-colors duration-200 group-hover:text-white/[0.14] sm:block"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </article>
  );
}

export function Warum({ data }: WarumProps) {
  const [featured, ...secondaryItems] = WARUM_ITEMS;
  const region = data.einzugsgebiet ?? `${data.ort} und Umgebung`;
  const FeaturedIcon = iconMap[featured.icon];

  return (
    <section
      id="warum"
      className="bg-[var(--farbe-dunkel)] py-20 text-[var(--farbe-text-auf-dunkel)] lg:py-28"
    >
      <Container>
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <Heading
            as="h2"
            className="text-3xl text-[var(--farbe-text-auf-dunkel)] sm:text-4xl lg:text-5xl"
          >
            Warum{" "}
            <span className="text-[var(--farbe-text-auf-dunkel)]/45">
              {data.firma}
            </span>
          </Heading>
          <p className="mt-4 font-body text-base leading-relaxed text-[var(--farbe-text-auf-dunkel)]/70 sm:text-lg">
            Verlässlichkeit, Qualität und persönlicher Service: das macht den
            Unterschied für Ihren Garten.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          <ScrollReveal className="lg:col-span-5" delay={0}>
            <FeaturedCard
              item={featured}
              Icon={FeaturedIcon}
              region={region}
            />
          </ScrollReveal>

          <div className="flex flex-col gap-5 lg:col-span-7 lg:justify-between lg:gap-6">
            {secondaryItems.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <ScrollReveal key={item.title} delay={0.08 + index * 0.08}>
                  <SecondaryCard
                    item={item}
                    Icon={Icon}
                    index={index + 1}
                    region={region}
                  />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
