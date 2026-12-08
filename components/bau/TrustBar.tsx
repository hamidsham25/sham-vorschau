import { CountUp } from "@/components/bau/CountUp";
import { Reveal } from "@/components/bau/Reveal";
import type { BauTrustItem } from "@/content/bau/types";

type TrustBarProps = {
  items: BauTrustItem[];
};

function TrustValue({ wert }: { wert: string }) {
  const hasPlus = wert.endsWith("+");
  const numeric = hasPlus ? wert.slice(0, -1) : wert;

  return (
    <>
      <CountUp wert={numeric} />
      {hasPlus ? "+" : null}
      {numeric === "4,9" ? (
        <>
          {" "}
          <small>von 5</small>
        </>
      ) : null}
    </>
  );
}

export function TrustBar({ items }: TrustBarProps) {
  return (
    <section className="b-trust" aria-label="Zahlen und Nachweise">
      <div className="b-container">
        <div className="b-trust__grid">
          {items.map((item, index) => (
            <Reveal key={item.text} className="b-trust__item" stagger={index}>
              <span className="b-trust__value">
                <TrustValue wert={item.wert} />
              </span>
              <span className="b-trust__text">{item.text}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
