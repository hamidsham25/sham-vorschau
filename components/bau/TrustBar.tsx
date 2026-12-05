import { Reveal } from "@/components/bau/Reveal";
import type { BauTrustItem } from "@/content/bau/types";

type TrustBarProps = {
  items: BauTrustItem[];
};

function formatTrustValue(wert: string) {
  if (wert === "4,9") {
    return (
      <>
        4,9 <small>von 5</small>
      </>
    );
  }
  return wert;
}

export function TrustBar({ items }: TrustBarProps) {
  return (
    <section className="b-trust" aria-label="Zahlen und Nachweise">
      <div className="b-container">
        <div className="b-trust__grid">
          {items.map((item, index) => (
            <Reveal key={item.text} className="b-trust__item" stagger={index}>
              <span className="b-trust__value" data-bau-count={item.wert}>
                {formatTrustValue(item.wert)}
              </span>
              <span className="b-trust__text">{item.text}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
