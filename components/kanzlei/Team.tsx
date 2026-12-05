import { CareerBlock } from "@/components/kanzlei/CareerBlock";
import { Reveal } from "@/components/kanzlei/Reveal";
import { TeamCard } from "@/components/kanzlei/TeamCard";
import type { Vorschau } from "@/lib/lead";

type TeamProps = {
  data: Vorschau;
};

export function Team({ data }: TeamProps) {
  const b = data.beratung;
  if (!b?.team.length) return null;

  return (
    <section
      className="k-section"
      id="team"
      style={{ paddingTop: "var(--space-12)" }}
    >
      <div className="k-container">
        <Reveal>
          <div className="k-section__head">
            <div>
              <span className="k-eyebrow">Ihr Team</span>
              <h2 className="k-h2">Feste Ansprechpartner statt Hotline</h2>
            </div>
          </div>
        </Reveal>
        <div className="k-split">
          <div className="k-grid-2">
            {b.team.map((member, index) => (
              <Reveal key={member.name} stagger={index}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
          {b.career ? (
            <Reveal stagger={b.team.length} className="h-full">
              <CareerBlock career={b.career} />
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
