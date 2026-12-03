/**
 * What the shop sells: two kits, one per character. Each kit is the sweatshirt plus
 * all three of that character's sets, so the sets are never sold on their own.
 *
 * Live prices and stock come from the API (see lib/catalog) and are applied
 * over these in ShopProvider; KIT_PRICE here is only the fallback when the
 * API is unreachable. The real price is set in the admin portal.
 */

import { type CharacterId, CHARACTERS } from "./characters";

/** A picture in a product card: a piece of a character, or the printed tee. */
export type Shot = { character: CharacterId; id: string } | "tee";

export type Product = {
  id: string;
  name: string;
  sub: string;
  price: number;
  was?: number;
  per?: string;
  shots: Shot[];
  looks: string;
  flag?: string;
  cta?: string;
  /** The character this kit is for. */
  character?: CharacterId;
  /** Live from the API (lib/catalog): false when the kit is switched off in the admin. */
  available?: boolean;
  /** Live from the API: out of stock but still orderable; ships later. */
  backorder?: boolean;
  backorderNote?: string | null;
  /** Live from the API: availability of each size. Absent when the API can't be reached. */
  sizes?: Record<string, { purchasable: boolean; backorder: boolean }>;
};

export const CURRENCY = "USD";
export const money = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });

export const KIT_PRICE = 39.99;

export const kitId = (c: CharacterId) => `kit-${c}`;

function kit(c: CharacterId): Product {
  const def = CHARACTERS[c];
  const pieces = def.sets.length * def.slots.length;
  return {
    id: kitId(c),
    name: c === "boy" ? "Boys Playwear Kit" : "Girls Playwear Kit",
    sub: `Sweatshirt + all ${def.sets.length} sets, ${pieces} velcro pieces`,
    price: KIT_PRICE,
    shots: ["tee", ...def.sets.map((s) => ({ character: c, id: s.pieces[1] }))],
    looks: `${3 ** def.slots.length} complete looks`,
    character: c,
  };
}

export const PRODUCTS: Product[] = [kit("boy"), kit("girl")];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/** Products on show for a character: shared ones plus that character's own. */
export const productsFor = (c: CharacterId) =>
  PRODUCTS.filter((p) => !p.character || p.character === c);

/* -------------------------------------------------------------------- sizes -- */

/** Kids' sizes, chosen by height (a child between two sizes goes up). */
export type Size = { id: string; inches: string; cm: string };

export const SIZES: Size[] = [
  { id: "4T", inches: "39 to 41 in", cm: "99 to 104 cm" },
  { id: "5T", inches: "42 to 44 in", cm: "107 to 112 cm" },
  { id: "6Y", inches: "45 to 47 in", cm: "114 to 119 cm" },
  { id: "7Y", inches: "48 to 50 in", cm: "122 to 127 cm" },
  { id: "8Y", inches: "51 to 53 in", cm: "130 to 135 cm" },
  // 9Y to 12Y are estimates until the manufacturer's chart arrives.
  { id: "9Y", inches: "53 to 55 in", cm: "135 to 140 cm" },
  { id: "10Y", inches: "55 to 57 in", cm: "140 to 145 cm" },
  { id: "11Y", inches: "57 to 59 in", cm: "145 to 150 cm" },
  { id: "12Y", inches: "59 to 61 in", cm: "150 to 155 cm" },
];

export const DEFAULT_SIZE = "5T";
export const sizeById = (id: string) => SIZES.find((s) => s.id === id);

/** Labels used in baskets saved before the size change (2T and 3T are no longer made). */
const OLD_SIZES: Record<string, string> = { "5": "5T", "6": "6Y", "7": "7Y", "8": "8Y" };
export const normalizeSize = (id: string) => (Object.hasOwn(OLD_SIZES, id) ? OLD_SIZES[id] : id);

/** Can this size of a kit be bought, and does it ship late? Falls back to the kit as a whole. */
export const sizeState = (p: Product, size: string) => {
  const live = p.sizes?.[size];
  return live
    ? { available: live.purchasable, backorder: live.backorder }
    : { available: p.available !== false, backorder: !!p.backorder };
};

/* ------------------------------------------------------------------ colours -- */

/** Stock shirt colours. `line` is the outline, `collar` the neck rib. */
export type ShirtColour = { id: string; name: string; body: string; collar: string; line: string };

export const SHIRT_COLOURS: ShirtColour[] = [
  { id: "navy", name: "Navy", body: "#0B2243", collar: "#16395C", line: "#071A33" },
  { id: "ink", name: "Almost black", body: "#1E1E27", collar: "#32323E", line: "#0B0B10" },
  { id: "berry", name: "Berry", body: "#C81E3C", collar: "#E03552", line: "#8E1129" },
  { id: "forest", name: "Forest", body: "#17594A", collar: "#23755F", line: "#0D3A2F" },
  { id: "grape", name: "Grape", body: "#6A2FA0", collar: "#8544BF", line: "#45197A" },
  { id: "sand", name: "Sand", body: "#E5D2B0", collar: "#F1E5CF", line: "#B4A07C" },
];

/** Ink or cream, whichever stays readable on the given shirt (Rec. 709). */
export const readableOn = (hex: string) => {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150 ? "#200242" : "#FFF7EF";
};
