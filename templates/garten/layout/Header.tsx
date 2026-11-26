"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IconMenu, IconX } from "@/templates/garten/icons";
import { Container } from "@/templates/garten/ui/Container";
import type { Vorschau } from "@/lib/lead";

type NavLink = { label: string; href: string };

type HeaderProps = {
  data: Vorschau;
  navLinks: NavLink[];
};

const SCROLL_THRESHOLD = 32;

function scrollToTop() {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
  window.scrollTo({ top: 0, behavior });
}

export function Header({ data, navLinks }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = isScrolled || open;

  function handleBrandClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setOpen(false);
    scrollToTop();
  }

  function handleNavClick() {
    setOpen(false);
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-[background-color,box-shadow] duration-300 ${
        isSolid
          ? "bg-white/95 shadow-[0_1px_12px_rgba(0,0,0,0.06)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <Container className="flex h-20 items-center justify-between gap-4 lg:h-24">
        <a
          href="#top"
          onClick={handleBrandClick}
          className={`heading flex items-center gap-3 text-lg transition-colors duration-300 hover:opacity-70 sm:text-xl ${
            isSolid
              ? "text-[var(--farbe-dunkel)]"
              : "text-[var(--farbe-text-auf-dunkel)]"
          }`}
        >
          {data.logo ? (
            <span className="relative h-9 w-9 overflow-hidden rounded-full sm:h-10 sm:w-10">
              <Image
                src={data.logo}
                alt=""
                fill
                sizes="40px"
                className="object-cover"
              />
            </span>
          ) : null}
          <span className="truncate">{data.firma}</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hauptnavigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className={`font-heading text-base font-semibold uppercase tracking-wide transition-colors duration-300 lg:text-lg ${
                isSolid
                  ? "text-[var(--farbe-text)] hover:text-[var(--farbe-akzent)]"
                  : "text-[var(--farbe-text-auf-dunkel)]/90 hover:text-[var(--farbe-akzent)]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#kontakt"
          onClick={handleNavClick}
          className="hidden rounded-full bg-[var(--farbe-akzent)] px-8 py-3 font-heading text-base font-semibold uppercase tracking-wide text-[var(--farbe-auf-akzent)] transition-colors duration-200 hover:bg-[var(--farbe-akzent-hover)] lg:inline-flex lg:text-lg"
        >
          Angebot anfragen
        </a>

        <button
          type="button"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-full p-2 transition-colors duration-300 lg:hidden ${
            isSolid
              ? "text-[var(--farbe-dunkel)] hover:bg-[var(--farbe-dunkel)]/10"
              : "text-[var(--farbe-text-auf-dunkel)] hover:bg-white/10"
          }`}
        >
          {open ? <IconX size={24} /> : <IconMenu size={24} />}
        </button>
      </Container>

      {open ? (
        <div
          className={`lg:hidden ${
            isSolid
              ? "bg-white/95 backdrop-blur-md"
              : "bg-[var(--farbe-dunkel)]/95 backdrop-blur-md"
          }`}
        >
          <Container as="nav" className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`rounded-2xl px-4 py-3 font-heading text-lg font-semibold uppercase tracking-wide transition-colors duration-200 ${
                  isSolid
                    ? "text-[var(--farbe-text)] hover:bg-[var(--farbe-dunkel)]/5 hover:text-[var(--farbe-akzent)]"
                    : "text-[var(--farbe-text-auf-dunkel)]/90 hover:bg-white/10 hover:text-[var(--farbe-akzent)]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={handleNavClick}
              className="mt-2 rounded-full bg-[var(--farbe-akzent)] px-8 py-3.5 text-center font-heading text-lg font-semibold uppercase tracking-wide text-[var(--farbe-auf-akzent)] transition-colors duration-200 hover:bg-[var(--farbe-akzent-hover)]"
            >
              Angebot anfragen
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
