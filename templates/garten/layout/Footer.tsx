import { IconLeaf } from "@/templates/garten/icons";
import { Container } from "@/templates/garten/ui/Container";
import type { Vorschau } from "@/lib/lead";

type NavLink = { label: string; href: string };

type FooterProps = {
  data: Vorschau;
  navLinks: NavLink[];
  vorschauHinweis: boolean;
};

export function Footer({ data, navLinks, vorschauHinweis }: FooterProps) {
  const leistungLinks = data.leistungen.slice(0, 5).map((leistung) => ({
    label: leistung.titel,
    href: "#leistungen",
  }));

  const linkClassName =
    "font-heading text-base font-semibold uppercase tracking-wide text-[var(--farbe-text-auf-dunkel)]/80 transition-colors duration-200 hover:text-[var(--farbe-akzent)]";

  const columnTitleClassName =
    "font-heading text-lg font-semibold uppercase tracking-wide text-[var(--farbe-text-auf-dunkel)] lg:text-xl";

  return (
    <footer className="bg-[var(--farbe-dunkel)] text-[var(--farbe-text-auf-dunkel)]">
      <Container className="py-16 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-20 xl:gap-28">
          <div className="max-w-sm shrink-0">
            <a
              href="#top"
              className="heading inline-flex items-center gap-2 text-xl text-[var(--farbe-text-auf-dunkel)] transition-opacity duration-200 hover:opacity-80"
            >
              <IconLeaf
                size={24}
                className="text-[var(--farbe-akzent)]"
              />
              {data.firma}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--farbe-text-auf-dunkel)]/70">
              {data.claim}
              {data.einzugsgebiet
                ? ` In ${data.einzugsgebiet}.`
                : data.ort
                  ? ` In und um ${data.ort}.`
                  : null}
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-10 sm:grid-cols-3 lg:gap-x-12 xl:gap-x-16">
            <div>
              <p className={columnTitleClassName}>Navigation</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#top" className={linkClassName}>
                    Start
                  </a>
                </li>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClassName}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={columnTitleClassName}>Leistungen</p>
              <ul className="mt-4 space-y-3">
                {leistungLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={linkClassName}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={columnTitleClassName}>Kontakt</p>
              <ul className="mt-4 space-y-3">
                {data.adresse ? (
                  <li className="font-body text-sm leading-relaxed text-[var(--farbe-text-auf-dunkel)]/70 normal-case tracking-normal">
                    {data.adresse}
                  </li>
                ) : (
                  <li className="font-body text-sm leading-relaxed text-[var(--farbe-text-auf-dunkel)]/70 normal-case tracking-normal">
                    {data.ort}
                  </li>
                )}
                <li>
                  <a href={`tel:${data.telefon.replace(/[^\d+]/g, "")}`} className={linkClassName}>
                    {data.telefon}
                  </a>
                </li>
                {data.email ? (
                  <li>
                    <a href={`mailto:${data.email}`} className={linkClassName}>
                      {data.email}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--farbe-text-auf-dunkel)]/15 pt-8 text-center">
          {vorschauHinweis ? (
            <p className="text-sm text-[var(--farbe-text-auf-dunkel)]/60">
              Vorschau von Sham Studio
            </p>
          ) : (
            <p className="text-sm text-[var(--farbe-text-auf-dunkel)]/60">
              {data.firma}
            </p>
          )}
        </div>
      </Container>
    </footer>
  );
}
