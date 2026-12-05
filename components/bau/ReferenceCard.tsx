import Image from "next/image";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import type { BauReferenz } from "@/content/bau/types";

type ReferenceCardProps = {
  referenz: BauReferenz;
};

export function ReferenceCard({ referenz }: ReferenceCardProps) {
  return (
    <figure className={`b-ref${referenz.wide ? " b-ref--wide" : ""}`}>
      <div className="b-ref__media">
        {referenz.bild ? (
          <Image
            src={referenz.bild}
            alt=""
            width={referenz.wide ? 960 : 640}
            height={480}
            className="h-full w-full object-cover"
          />
        ) : (
          <MediaPlaceholder label={referenz.bildLabel} />
        )}
      </div>
      <figcaption>
        <strong>{referenz.titel}</strong>
        <span>
          {referenz.ort} · {referenz.jahr}
        </span>
      </figcaption>
    </figure>
  );
}
