import type { Branche } from "@/lib/lead";
import maler from "@/content/bau/maler";
import steuerberater from "@/content/beratung/steuerberater";
import gartenUndLandschaftsbau from "./garten-und-landschaftsbau";

export const branchen: Record<string, Branche> = {
  [gartenUndLandschaftsbau.name]: gartenUndLandschaftsbau,
  [steuerberater.name]: steuerberater,
  [maler.name]: maler,
};
