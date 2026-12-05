import type { Metadata } from "next";
import Link from "next/link";
import { demoListe } from "@/content/demos";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

function ProduktionsStartseite() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <p>Vorschau-Server von Sham Studio</p>
    </main>
  );
}

function DevDemoUebersicht() {
  const verfuegbar = demoListe.filter((d) => d.verfuegbar);
  const geplant = demoListe.filter((d) => !d.verfuegbar);

  return (
    <main
      style={{
        background: "#fff",
        color: "#111",
        fontFamily: "system-ui, sans-serif",
        maxWidth: "40rem",
        margin: "0 auto",
        padding: "2rem 1.25rem",
      }}
    >
      <h1 style={{ fontSize: "1.25rem", fontWeight: 600, margin: "0 0 1.5rem" }}>
        Demo-Übersicht
      </h1>

      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {verfuegbar.map((demo) => (
          <li
            key={demo.familie}
            style={{
              borderTop: "1px solid #e5e5e5",
              padding: "1rem 0",
            }}
          >
            <Link
              href={demo.pfad}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              <div style={{ fontWeight: 600 }}>{demo.name}</div>
              <div style={{ color: "#555", marginTop: "0.25rem" }}>
                {demo.pfad}
              </div>
              <div style={{ color: "#555", marginTop: "0.25rem" }}>
                {demo.branchen.join(", ")}
              </div>
            </Link>
          </li>
        ))}

        {geplant.map((demo) => (
          <li
            key={demo.familie}
            style={{
              borderTop: "1px solid #e5e5e5",
              padding: "1rem 0",
              color: "#999",
              cursor: "default",
            }}
            aria-disabled="true"
          >
            <div style={{ fontWeight: 600 }}>{demo.name}</div>
            <div style={{ marginTop: "0.25rem" }}>{demo.pfad}</div>
            <div style={{ marginTop: "0.25rem" }}>
              {demo.branchen.join(", ")}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default function Home() {
  if (process.env.NODE_ENV === "development") {
    return <DevDemoUebersicht />;
  }
  return <ProduktionsStartseite />;
}
