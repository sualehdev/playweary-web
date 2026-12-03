/**
 * The shirt photos shown in the gallery (public/shirts, made by `npm run shirts`
 * from the designer's PW folder). Each character has three shirts, one per variant. Sizes are the source image sizes, so the page can reserve the space.
 */

import type { CharacterId } from "./characters";

export type Shirt = {
  id: string;
  alt: string;
};

export const SHIRT_SIZE: Record<CharacterId, { w: number; h: number }> = {
  boy: { w: 1101, h: 1429 },
  girl: { w: 1402, h: 1122 },
};

export const SHIRTS: Record<CharacterId, Shirt[]> = {
  // Order matters: shirt n is the photo for variant n, i.e. the same set the variant tile shows.
  boy: [
    { id: "boy-blue", alt: "Navy Playweary sweatshirt with a boy character in a blue hoodie and grey shorts" },
    { id: "boy-teal", alt: "Navy Playweary sweatshirt with a boy character in a teal and lime sports kit" },
    { id: "boy-safari", alt: "Navy Playweary sweatshirt with a boy character in a safari outfit" },
  ],
  girl: [
    { id: "girl-pink", alt: "Pink Playweary sweatshirt with a girl character in a floral dress and sun hat" },
    { id: "girl-green", alt: "Pink Playweary sweatshirt with a girl character in a green top, wide jeans and a bucket hat" },
    { id: "girl-blue", alt: "Pink Playweary sweatshirt with a girl character in a blue top and denim skirt" },
  ],
};

/**
 * The product page gallery, in slide order (made by `npm run shirts` from the
 * "Boy Banners" and "Girls Banners" folders). All are 1140 × 912.
 */
const photos = (c: CharacterId, alts: string[]) => alts.map((alt, i) => ({ id: `${c}-photo-${i + 1}`, w: 1140, h: 912, alt }));

export const GALLERY: Record<CharacterId, (Shirt & { w: number; h: number })[]> = {
  boy: photos("boy", [
    "Navy Playweary sweatshirt laid flat with the boy in a safari outfit, two more velcro sets and the blue storage bag",
    "A child's hands dressing the character on the navy sweatshirt, surrounded by the velcro sets and storage bag",
    "A child holding the navy sweatshirt beside the open blue storage bag with its velcro sets",
    "Close-up of the blue hoodie and grey shorts being pressed onto the boy character",
    "Close-up of the teal and lime sports kit being pressed onto the boy character",
    "Close-up of the safari outfit being pressed onto the boy character",
  ]),
  girl: photos("girl", [
    "Pink Playweary sweatshirt laid flat with the girl in a floral dress, two more velcro sets and the purple storage case",
    "A child's hands dressing the girl character in the green top and jeans, surrounded by the velcro sets",
    "A child holding the pink sweatshirt over the open purple storage case with its velcro sets",
    "Close-up of the floral dress being placed on the girl character",
    "Close-up of the green top and wide jeans being placed on the girl character",
  ]),
};

export const shirtSrc = (id: string, w: 640 | 1100) => `/shirts/${id}-${w}.webp`;
