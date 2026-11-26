"use client";

import { KontaktFormular, telLink, whatsappLink } from "@/lib/kontakt";
import {
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/templates/garten/icons";
import { Section } from "@/templates/garten/ui/Section";
import { Heading } from "@/templates/garten/ui/Heading";
import { ScrollReveal } from "@/templates/garten/ui/ScrollReveal";
import type { Vorschau } from "@/lib/lead";

type KontaktProps = {
  data: Vorschau;
};

function CircleGradientPattern() {
  const rings = [
    { heightPercent: 130, color: "bg-white/[0.06]" },
    { heightPercent: 108, color: "bg-white/[0.12]" },
    { heightPercent: 88, color: "bg-[var(--farbe-hell)]/20" },
    { heightPercent: 70, color: "bg-[var(--farbe-hell)]/45" },
    { heightPercent: 52, color: "bg-white/75" },
    { heightPercent: 36, color: "bg-white" },
  ] as const;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl sm:rounded-[2rem]"
    >
      <div className="absolute inset-y-0 right-0 w-px translate-x-1/2">
        {rings.map((ring) => (
          <div
            key={ring.heightPercent}
            className={`absolute top-1/2 left-0 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full ${ring.color}`}
            style={{ height: `${ring.heightPercent}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function CtaPillButton({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-4 rounded-full bg-[var(--farbe-text)] py-2.5 pl-6 pr-2 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-hell)] transition-colors duration-200 hover:bg-[var(--farbe-dunkel)] sm:py-3 sm:pl-7 sm:pr-2.5 sm:text-base"
    >
      <span>{children}</span>
      <span
        aria-hidden
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 sm:h-10 sm:w-10"
      />
    </a>
  );
}

export function Kontakt({ data }: KontaktProps) {
  const nachricht = `Guten Tag, ich interessiere mich für eine Anfrage an ${data.firma}.`;

  return (
    <Section id="kontakt" className="bg-[var(--farbe-flaeche)]">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-3xl bg-[var(--farbe-dunkel)] px-6 py-12 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <CircleGradientPattern />

          <div className="relative z-10 max-w-xl">
            <Heading
              as="h2"
              className="text-3xl text-[var(--farbe-text-auf-dunkel)] sm:text-4xl lg:text-5xl"
            >
              Lassen Sie uns
              <br />
              in Verbindung
              <span className="text-[var(--farbe-text-auf-dunkel)]/45">
                {" "}
                treten.
              </span>
            </Heading>

            <p className="mt-5 max-w-[50ch] font-body text-base leading-relaxed text-[var(--farbe-text-auf-dunkel)]/80 sm:mt-6 sm:text-lg">
              Ob Neugestaltung, Erweiterung oder einzelne Leistungen: wir
              beraten Sie unverbindlich und erstellen ein individuelles Angebot
              für Ihr Projekt.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <CtaPillButton href="#kontakt-formular">
                Angebot anfragen
              </CtaPillButton>
              <CtaPillButton href={telLink(data.telefon)}>Anrufen</CtaPillButton>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <div
        id="kontakt-formular"
        className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12"
      >
        <ScrollReveal>
          <Heading as="h3" className="text-2xl sm:text-3xl">
            Schreiben Sie{" "}
            <span className="text-[var(--farbe-nebentext)]">uns</span>
          </Heading>
          <p className="mt-3 max-w-md font-body text-base leading-relaxed text-[var(--farbe-nebentext)]">
            Erzählen Sie uns von Ihrem Projekt. Wir melden uns zeitnah mit einem
            Terminvorschlag.
          </p>

          <div className="garten-kontakt-formular mt-8">
            <KontaktFormular firma={data.firma} />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <aside className="rounded-3xl border border-[var(--farbe-dunkel)]/8 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-8 lg:sticky lg:top-28">
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-[var(--farbe-nebentext)]">
              Direkt erreichen
            </p>

            <ul className="mt-6 space-y-5">
              <li>
                <a
                  href={telLink(data.telefon)}
                  className="group flex items-start gap-3 transition-colors duration-200 hover:text-[var(--farbe-akzent)]"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--farbe-flaeche)] text-[var(--farbe-dunkel)] transition-colors duration-200 group-hover:bg-[var(--farbe-akzent)] group-hover:text-[var(--farbe-auf-akzent)]">
                    <IconPhone size={16} />
                  </span>
                  <span>
                    <span className="block font-heading text-xs font-semibold uppercase tracking-wide text-[var(--farbe-nebentext)]">
                      Telefon
                    </span>
                    <span className="mt-0.5 block font-body text-base text-[var(--farbe-text)]">
                      {data.telefon}
                    </span>
                  </span>
                </a>
              </li>

              {data.whatsapp ? (
                <li>
                  <a
                    href={whatsappLink(data.whatsapp, nachricht)}
                    className="group flex items-start gap-3 transition-colors duration-200 hover:text-[var(--farbe-akzent)]"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--farbe-flaeche)] text-[var(--farbe-dunkel)] transition-colors duration-200 group-hover:bg-[var(--farbe-akzent)] group-hover:text-[var(--farbe-auf-akzent)]">
                      <IconPhone size={16} />
                    </span>
                    <span>
                      <span className="block font-heading text-xs font-semibold uppercase tracking-wide text-[var(--farbe-nebentext)]">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block font-body text-base text-[var(--farbe-text)]">
                        {data.whatsapp}
                      </span>
                    </span>
                  </a>
                </li>
              ) : null}

              {data.email ? (
                <li>
                  <a
                    href={`mailto:${data.email}`}
                    className="group flex items-start gap-3 transition-colors duration-200 hover:text-[var(--farbe-akzent)]"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--farbe-flaeche)] text-[var(--farbe-dunkel)] transition-colors duration-200 group-hover:bg-[var(--farbe-akzent)] group-hover:text-[var(--farbe-auf-akzent)]">
                      <IconMail size={16} />
                    </span>
                    <span>
                      <span className="block font-heading text-xs font-semibold uppercase tracking-wide text-[var(--farbe-nebentext)]">
                        E-Mail
                      </span>
                      <span className="mt-0.5 block font-body text-base text-[var(--farbe-text)]">
                        {data.email}
                      </span>
                    </span>
                  </a>
                </li>
              ) : null}

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--farbe-flaeche)] text-[var(--farbe-dunkel)]">
                  <IconMapPin size={16} />
                </span>
                <span>
                  <span className="block font-heading text-xs font-semibold uppercase tracking-wide text-[var(--farbe-nebentext)]">
                    Adresse
                  </span>
                  <span className="mt-0.5 block font-body text-base text-[var(--farbe-text)]">
                    {data.adresse ?? data.ort}
                  </span>
                </span>
              </li>
            </ul>
          </aside>
        </ScrollReveal>
      </div>
    </Section>
  );
}
