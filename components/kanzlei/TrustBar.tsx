import { Reveal } from "@/components/kanzlei/Reveal";
import type { Vorschau } from "@/lib/lead";

type TrustBarProps = {
  data: Vorschau;
};

export function TrustBar({ data }: TrustBarProps) {
  const items = data.beratung?.trustBar;
  if (!items?.length) return null;

  return (
    <section style={{ padding: "var(--space-12) 0" }}>
      <div className="k-container">
        <Reveal>
          <div className="k-trustbar">
            {items.map((item) => (
              <div key={item.label} className="k-trustbar__item">
                <span className="k-trustbar__label">{item.label}</span>
                <span className="k-trustbar__value">
                  {item.stars ? (
                    <>
                      <span className="k-stars">★★★★★</span> {item.value}
                    </>
                  ) : (
                    item.value
                  )}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
