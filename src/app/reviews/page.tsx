import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ReviewsBrowser from "@/components/ReviewsBrowser";
import { productPath } from "@/content/productPages";
import { getReviews } from "@/lib/reviews.server";
import "@/styles/reviews.css";

const TITLE = "Customer Reviews | Playweary";
const DESCRIPTION = "Read what parents say about the Playweary Magic Makeover Sweatshirt kits for boys and girls.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/reviews" },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: "/reviews" },
};

export default async function ReviewsPage() {
  const { all } = await getReviews();
  return (
    <PageShell>
      <header className="rvHero">
        <div className="wrap">
          <span className="eyebrow">Reviews</span>
          <h1>What parents are saying</h1>
          <p>Honest words about the sweatshirts, the swapping and the fun. Had a kit? Leave yours on its product page.</p>
          <p className="rvHeroLinks">
            <Link className="btn sm" href={productPath("boy")}>Boys kit</Link>
            <Link className="btn sm pink" href={productPath("girl")}>Girls kit</Link>
          </p>
        </div>
      </header>
      <ReviewsBrowser reviews={all} />
    </PageShell>
  );
}
