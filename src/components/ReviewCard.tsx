import type { Review } from "@/content/reviews";
import Stars from "./Stars";

export default function ReviewCard({ review, showKit = false }: { review: Review; showKit?: boolean }) {
  return (
    <figure className="rvCard">
      <Stars value={review.rating} size="sm" />
      <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
      <figcaption>
        <b>{review.name}</b>
        {showKit ? <span className="rvKit">{review.kit === "boy" ? "Boys kit" : "Girls kit"}</span> : null}
      </figcaption>
    </figure>
  );
}
