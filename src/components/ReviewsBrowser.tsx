"use client";

import { useMemo, useState } from "react";
import { summarize, type Review } from "@/content/reviews";
import ReviewCard from "./ReviewCard";
import Stars from "./Stars";

const PAGE = 9;
type KitFilter = "all" | "boy" | "girl";

/** The /reviews list: kit and star filters plus "Load more". */
export default function ReviewsBrowser({ reviews }: { reviews: Review[] }) {
  const [kit, setKit] = useState<KitFilter>("all");
  const [stars, setStars] = useState(0);
  const [limit, setLimit] = useState(PAGE);

  const { average, count } = useMemo(() => summarize(reviews), [reviews]);
  const dist = useMemo(() => [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length })), [reviews]);
  const list = useMemo(() => reviews.filter((r) => (kit === "all" || r.kit === kit) && (!stars || r.rating === stars)), [reviews, kit, stars]);

  return (
    <div className="wrap rvPage">
      <div className="rvOverview card">
        <div className="rvBig">
          <b>{average.toFixed(1)}</b>
          <Stars value={average} size="lg" label={`Average rating ${average} out of 5`} />
          <span>{count} reviews</span>
        </div>
        <ul className="rvBars" aria-label="Rating breakdown">
          {dist.map(({ n, c }) => (
            <li key={n}>
              <button type="button" className={stars === n ? "on" : ""} onClick={() => { setStars(stars === n ? 0 : n); setLimit(PAGE); }} aria-pressed={stars === n}>
                <span>{n} ★</span>
                <i><u style={{ width: (count ? (c / count) * 100 : 0) + "%" }} /></i>
                <span>{c}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rvFilters" role="group" aria-label="Filter by kit">
        {([["all", "All reviews"], ["boy", "Boys kit"], ["girl", "Girls kit"]] as const).map(([id, label]) => (
          <button key={id} type="button" className={kit === id ? "on" : ""} aria-pressed={kit === id} onClick={() => { setKit(id); setLimit(PAGE); }}>
            {label}
          </button>
        ))}
        {stars ? (
          <button type="button" className="clear" onClick={() => setStars(0)}>
            {stars} stars ✕
          </button>
        ) : null}
      </div>

      <p className="rvCount" role="status">
        Showing {Math.min(limit, list.length)} of {list.length}
      </p>
      {list.length ? (
        <div className="rvGrid">
          {list.slice(0, limit).map((r) => (
            <ReviewCard key={r.id} review={r} showKit />
          ))}
        </div>
      ) : (
        <p className="rvEmpty">No reviews match those filters yet.</p>
      )}
      {limit < list.length ? (
        <p className="rvMore">
          <button type="button" className="btn ghost" onClick={() => setLimit(limit + PAGE)}>
            Load more reviews
          </button>
        </p>
      ) : null}
    </div>
  );
}
