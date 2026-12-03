/**
 * Customer reviews.
 *
 * `SAMPLE_REVIEWS` are launch placeholders supplied by the brand. They are shown
 * on the site but are NEVER used for star-rating structured data (JSON-LD), and
 * should be replaced by real, moderated reviews (see the admin "Reviews" page).
 * Real reviews come from the API and have `source: "customer"`.
 */

export type ReviewKit = "boy" | "girl";

export type Review = {
  id: string;
  kit: ReviewKit;
  name: string;
  rating: number; // 1..5
  text: string;
  source: "sample" | "customer";
  /** ISO date, customer reviews only. */
  date?: string;
};

type Row = [name: string, rating: number, text: string];

const BOY: Row[] = [
  ["Olivia Bennett", 5, "My son absolutely loves this sweatshirt! He spends so much time changing the outfits and creating different looks. Such a clever idea!"],
  ["Daniel Foster", 5, "Really creative concept. My little boy enjoys picking different hairstyles and outfits every morning. Makes getting dressed more exciting."],
  ["Emily Carter", 4, "Great idea and lovely quality. My son enjoys playing with all the pieces. It took him a little time to understand how everything worked, but now he loves it."],
  ["James Wilson", 5, "Bought this as a birthday present and it was a hit! He immediately started swapping the outfits. Definitely something different from ordinary toys."],
  ["Sophia Mitchell", 5, "The interchangeable pieces are such a fun idea. My son keeps experimenting with different combinations. Very happy with the concept."],
  ["Michael Turner", 5, "Love that this combines clothing and imaginative play. My little one can entertain himself creating different characters."],
  ["Charlotte Davis", 4, "Really fun product. The different combinations keep my son interested. Would love to see even more character designs in the future."],
  ["Ethan Brooks", 5, "Such a smart alternative to buying lots of different printed sweatshirts. One kit offers so many combinations."],
  ["Grace Thompson", 5, "My nephew was so excited when he opened this gift. He immediately started changing the hairstyles and shoes. Great gift idea!"],
  ["William Parker", 5, "The concept is brilliant. My son enjoys choosing his own combinations, and I love seeing his creativity."],
  ["Hannah Lewis", 4, "Very cute and interactive. The pieces are easy to swap, although we need to remind our little one to put them back in the box."],
  ["Benjamin Clark", 5, "Something genuinely different for kids. It keeps my son busy and gives him something creative to do without a screen."],
  ["Ava Richardson", 5, "Bought this for my little boy and he loves making new looks. It's become one of his favourite activities."],
  ["Lucas Anderson", 4, "Nice quality and a clever design. Sizing took a little checking because it is based on height, but the finished fit is good."],
  ["Mia Robinson", 5, "Really impressed by the creativity behind this product. My son enjoys mixing and matching everything. Would happily consider another kit."],
];

const GIRL: Row[] = [
  ["Isabella Morgan", 5, "My daughter absolutely loves choosing different outfits for her character. She keeps coming up with new combinations. So much fun!"],
  ["Noah Campbell", 5, "Bought this for my niece and she was delighted. The interchangeable pieces make the sweatshirt feel like a completely different outfit every time."],
  ["Amelia Scott", 5, "Such a thoughtful gift for little girls who love dressing up. She enjoys changing the hairstyles and creating her own styles."],
  ["Henry Adams", 4, "Lovely concept and a fun experience. My daughter especially enjoys mixing different hairstyles with the outfits."],
  ["Lily Edwards", 5, "This is such a fun twist on ordinary kids' clothing. My daughter gets excited about choosing which look to wear."],
  ["Alexander Wright", 5, "Really creative product. The different combinations make it much more interesting than a regular printed sweatshirt."],
  ["Ella Martinez", 4, "My daughter enjoys playing with the pieces. I particularly like that everything can be washed with the sweatshirt. Very practical concept."],
  ["Sebastian Hill", 5, "Got this as a Christmas gift and it was a lovely surprise. She spent ages trying different combinations."],
  ["Chloe Green", 5, "Absolutely adorable! My daughter loves being able to create her own looks. It's a lovely combination of fashion and play."],
  ["Matthew Baker", 5, "Great gift idea for creative kids. The interchangeable pieces make it feel like several different outfits in one."],
  ["Scarlett Nelson", 4, "Very clever design. My daughter loves changing the character's look. Keeping all the little pieces together is important, but the storage box helps."],
  ["David Phillips", 5, "Love the idea of encouraging creativity through something kids can actually wear. A really interesting product."],
  ["Zoe Campbell", 5, "My little girl enjoys making different combinations every day. It's fun watching her come up with her own styles."],
  ["Samuel Evans", 4, "Fun concept, nice presentation and lots of possibilities. Would love to see additional themed collections."],
  ["Victoria Collins", 5, "Such a unique idea for children's clothing. It makes getting dressed more interactive and gives little ones room to express their creativity."],
];

const toReviews = (kit: ReviewKit, rows: Row[]): Review[] =>
  rows.map(([name, rating, text], i) => ({ id: `sample-${kit}-${i + 1}`, kit, name, rating, text, source: "sample" as const }));

export const SAMPLE_REVIEWS: Review[] = [...toReviews("boy", BOY), ...toReviews("girl", GIRL)];

export type ReviewSummary = { average: number; count: number };

export function summarize(reviews: Review[]): ReviewSummary {
  const count = reviews.length;
  if (!count) return { average: 0, count: 0 };
  return { average: Math.round((reviews.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10, count };
}

/** Boy and girl reviews alternating, so a mixed strip shows both kits. */
export function interleave(reviews: Review[]): Review[] {
  const boy = reviews.filter((r) => r.kit === "boy");
  const girl = reviews.filter((r) => r.kit === "girl");
  const out: Review[] = [];
  for (let i = 0; i < Math.max(boy.length, girl.length); i++) {
    if (boy[i]) out.push(boy[i]);
    if (girl[i]) out.push(girl[i]);
  }
  return out;
}
