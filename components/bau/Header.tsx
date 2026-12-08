"use client";

import { useEffect, useState } from "react";
import { IconArrow, IconMenu } from "@/components/bau/icons";
import { telLink } from "@/lib/kontakt";
import type { BauFirma } from "@/content/bau/types";

type NavLink = { label: string; href: string };

type HeaderProps = {
  firma: BauFirma;
  nav: NavLink[];
};

export function Header({ firma, nav }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    function sync() {
      setMobile(mq.matches);
      if (!mq.matches) setOpen(false);
    }
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function close() {
    setOpen(false);
  }

  return (
    <header className={`b-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="b-container">
        <div className="b-header__block">
          <div className="b-header__field">
            <a
              className="b-logo"
              href="#top"
              aria-label={`${firma.name}, zur Startseite`}
            >
              <span className="b-logo__mark" aria-hidden="true">
                {firma.logoKuerzel}
              </span>
              <span className="b-logo__text">
                <span className="b-logo__name">{firma.logoText}</span>
                <span className="b-logo__sub">{firma.unterzeile}</span>
              </span>
            </a>
          </div>

          <nav className="b-header__field b-nav" aria-label="Hauptnavigation">
            <ul>
              {nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="b-header__field b-header__contact">
            <a className="b-header__phone" href={telLink(firma.telefon)}>
              <span>Anrufen</span>
              <span>{firma.telefon}</span>
            </a>
            <a className="b-header__cta" href="#kontakt">
              Anfrage stellen <IconArrow />
            </a>
          </div>

          {mobile ? (
            <div className="b-header__field b-header__field--burger">
              <button
                className="b-burger"
                type="button"
                aria-expanded={open}
                aria-controls="bau-mobilenav"
                aria-label={open ? "Menü schließen" : "Menü öffnen"}
                onClick={() => setOpen((prev) => !prev)}
              >
                <IconMenu />
              </button>
            </div>
          ) : null}
        </div>

        <nav
          className={`b-mobilenav${open ? " is-open" : ""}`}
          id="bau-mobilenav"
          aria-label="Mobile Navigation"
        >
          <ul>
            {nav.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#kontakt" onClick={close}>
                Kontakt
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
