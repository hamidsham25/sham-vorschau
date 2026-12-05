"use client";

import { useEffect, useState } from "react";
import { BtnArrow } from "@/components/kanzlei/BtnArrow";

type NavLink = { label: string; href: string };

type HeaderProps = {
  firma: string;
  logoKuerzel: string;
  untertitel: string;
  navLinks: NavLink[];
};

const iconClose = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const iconMenu = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export function Header({
  firma,
  logoKuerzel,
  untertitel,
  navLinks,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [activeHref, setActiveHref] = useState(navLinks[0]?.href ?? "");

  const solid = !overHero || open;

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let cancelled = false;
    let tries = 0;

    function connect() {
      if (cancelled) return;
      const sentinel = document.getElementById("k-hero-sentinel");
      if (!sentinel) {
        // Hero kann bei PPR/Streaming etwas später kommen
        if (tries < 60) {
          tries += 1;
          requestAnimationFrame(connect);
        }
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          setOverHero(entry.isIntersecting);
        },
        { threshold: 0, rootMargin: "0px 0px 0px 0px" },
      );
      observer.observe(sentinel);
    }

    connect();

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  function close() {
    setOpen(false);
  }

  return (
    <header className="k-header" data-solid={solid ? "true" : "false"}>
      <div className="k-header__inner">
        <a className="k-logo" href="#top" onClick={close}>
          <span className="k-logo__mark">{logoKuerzel}</span>
          <span className="k-logo__text">
            <span className="k-logo__name">{firma}</span>
            <span className="k-logo__sub">{untertitel}</span>
          </span>
        </a>

        <div className="k-header__end">
          <nav className="k-nav" aria-label="Hauptnavigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeHref === link.href ? "page" : undefined}
                onClick={() => setActiveHref(link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a className="k-btn k-btn--primary k-header__cta" href="#kontakt">
            Termin vereinbaren <BtnArrow />
          </a>

          <button
            type="button"
            className="k-header__burger"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="k-mobile-nav"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? iconClose : iconMenu}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="k-mobile-nav"
          className="k-header__mobile-nav"
          aria-label="Mobilnavigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeHref === link.href ? "page" : undefined}
              onClick={() => {
                setActiveHref(link.href);
                close();
              }}
            >
              {link.label}
            </a>
          ))}
          <a className="k-btn k-btn--primary" href="#kontakt" onClick={close}>
            Termin vereinbaren <BtnArrow />
          </a>
        </nav>
      ) : null}
    </header>
  );
}
