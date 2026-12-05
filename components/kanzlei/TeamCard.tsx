import Image from "next/image";
import type { BeratungTeamMitglied } from "@/lib/lead";

type TeamCardProps = {
  member: BeratungTeamMitglied;
};

export function TeamCard({ member }: TeamCardProps) {
  return (
    <div className="k-team">
      <div className="k-team__photo">
        {member.bild ? (
          <Image
            src={member.bild}
            alt={member.name}
            fill
            sizes="(max-width: 760px) 100vw, 25vw"
            className="object-cover"
          />
        ) : null}
      </div>
      <div>
        <h3 className="k-team__name">{member.name}</h3>
        <div className="k-team__role">{member.rolle}</div>
        {member.meta ? (
          <div className="k-team__meta">{member.meta}</div>
        ) : null}
      </div>
    </div>
  );
}
