import { BtnArrow } from "@/components/kanzlei/BtnArrow";
import type { BeratungInhalt } from "@/lib/lead";

type CareerBlockProps = {
  career: NonNullable<BeratungInhalt["career"]>;
};

export function CareerBlock({ career }: CareerBlockProps) {
  return (
    <div className="k-career h-full" id="karriere">
      <h2 className="k-career__title">{career.titel}</h2>
      <p className="k-career__text">{career.text}</p>
      <ul className="k-career__list">
        {career.stellen.map((stelle) => (
          <li key={stelle.titel}>
            <a href={stelle.href ?? "#kontakt"}>
              {stelle.titel} <BtnArrow />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
