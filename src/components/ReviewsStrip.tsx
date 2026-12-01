import Link from "next/link";
import { summarize, type ReviewKit } from "@/content/reviews";
import { getReviews } from "@/lib/reviews.server";
import ReviewCard from "./ReviewCard";
import Stars from "./Stars";

/**
 * A compact reviews band for any page. `kit` limits it to one kit's reviews,
 * `offset` lets different pages show different reviews, `form` adds the submit form.
 */
export default async function ReviewsStrip({
  kit,
  limit = 3,
  offset = 0,
  heading = "Loved by parents and kids",
  headingId = "rv-strip",
  headingTag: H = "h2",
  children,
}: {
  kit?: ReviewKit;
  limit?: number;
  offset?: number;
  heading?: string;
  headingId?: string;
  headingTag?: "h2" | "h3";
  /** Extra content under the cards, e.g. the review form. */
  children?: React.ReactNode;
}) {
  const { all } = await getReviews();
  const pool = kit ? all.filter((r) => r.kit === kit) : all;
  if (!pool.length) return null;
  const { average, count } = summarize(pool);
  const shown = Array.from({ length: Math.min(limit, pool.length) }, (_, i) => pool[(offset + i) % pool.length]);

  return (
    <section className="rvBand" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="rvHead">
          <span className="eyebrow">Reviews</span>
          <H id={headingId}>{heading}</H>
          <p className="rvSummary">
            <Stars value={average} size="lg" label={`Average rating ${average} out of 5`} />
            <b>{average.toFixed(1)}</b> <span>from {count} reviews</span>
          </p>
        </div>
        <div className="rvGrid">
          {shown.map((r) => (
            <ReviewCard key={r.id} review={r} showKit={!kit} />
          ))}
        </div>
        <p className="rvMore">
          <Link className="btn ghost sm" href="/reviews">
            Read all reviews <span aria-hidden="true">→</span>
          </Link>
        </p>
        {children}
      </div>
    </section>
  );
}
