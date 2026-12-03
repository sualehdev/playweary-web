/**
 * The footer's information pages. Mock copy written to read like the real
 * thing; swap in the final policy text before launch.
 */

import { SIZES } from "./products";

export type InfoEntry = { id: string; title: string; body: string[] };

export const INFO: InfoEntry[] = [
  {
    id: "sizing",
    title: "Sizing",
    body: [
      "Sizes go by height, not age. Measure your child standing, barefoot, against a wall, and pick the size that covers that height. Between two sizes? Go up: the sweatshirt has room to grow and the velcro pieces fit every size.",
      ...SIZES.map((s) => `Size ${s.id}: ${s.inches} tall (${s.cm}).`),
      "Not sure? Email a height and we will pick for you.",
    ],
  },
  {
    id: "delivery",
    title: "Shipping & returns",
    body: [
      "We offer free shipping to all 50 states and DC. Standard US shipping arrives in 5 to 7 business days. Orders placed before 2 pm ET on a weekday leave the same day.",
      "Returns are free for 30 days from delivery on unworn sweatshirts and unopened sets: send them back for a full refund, or swap a size at no cost. Write to hello@playweary.com with your order number to start a return. Full details are on our Shipping Policy and Returns & Refunds pages.",
    ],
  },
  {
    id: "fabric",
    title: "Fabric & care",
    body: [
      "Premium 100% Combed Cotton French Terry, approx. 6.5 oz/yd², OEKO-TEX Standard 100 certified. Soft hook-and-loop patches are stitched, not glued, so they stay put.",
      "Machine wash cold, inside out, with the pieces on or off. Tumble dry low or hang to dry. No bleach. We washed one sweatshirt 40 times and photographed it every tenth wash: the print and the patches held, and the colour barely moved.",
    ],
  },
  {
    id: "safety",
    title: "Safety",
    body: [
      "Does it scratch? The loop side is on the sweatshirt, the soft side faces your child, and every edge is bound, so nothing hard touches skin.",
      "Does it catch hair? The hook side lives on the back of each piece only and sits flat against the sweatshirt when worn.",
      "Small parts: the pieces are made for ages 4 and up. Keep loose pieces away from babies and younger siblings, and store them in the box between plays.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      "Email hello@playweary.com, Monday to Friday, 9 am to 5 pm ET. We reply within one business day. Full details are on our Contact page.",
    ],
  },
];
