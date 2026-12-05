import { CountUp } from "@/components/kanzlei/CountUp";
import { Reveal } from "@/components/kanzlei/Reveal";
import type { Vorschau } from "@/lib/lead";

type StatRowProps = {
  data: Vorschau;
};

export function StatRow({ data }: StatRowProps) {
  const stats = data.beratung?.stats;
  if (!stats?.length) return null;

  return (
    <section className="k-section" style={{ paddingBottom: 0 }}>
      <div className="k-container">
        <Reveal>
          <div className="k-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="k-stat">
                <div className="k-stat__value">
                  <CountUp wert={stat.wert} />
                  {stat.accent ? <em>{stat.accent}</em> : null}
                </div>
                <div className="k-stat__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
