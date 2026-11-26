import type { MetadataRoute } from "next";
import { NABIDKY } from "./data-nabidky";

export const dynamic = "force-static";

const WEB = "https://realfamily.cz";

export default function sitemap(): MetadataRoute.Sitemap {
  const stranky = ["", "nabidky/", "sluzby/", "sprava-nemovitosti/", "o-nas/", "kontakt/"];
  return [
    ...stranky.map((s) => ({ url: `${WEB}/${s}` })),
    ...NABIDKY.map((n) => ({ url: `${WEB}/nabidky/${n.kod}/` })),
  ];
}
