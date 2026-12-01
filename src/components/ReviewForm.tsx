"use client";

import { useRef, useState } from "react";
import { api, ApiError } from "@/lib/api";
import type { ReviewKit } from "@/content/reviews";
import "@/styles/contact.css";
import "@/styles/reviews.css";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function ReviewForm({ kit }: { kit: ReviewKit }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const alertRef = useRef<HTMLParagraphElement>(null);
  const shown = hover || rating;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!rating) {
      setError("Please choose a star rating.");
      requestAnimationFrame(() => alertRef.current?.focus());
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await api("/v1/reviews", {
        method: "POST",
        body: {
          kit,
          rating,
          name: String(f.get("name") ?? ""),
          text: String(f.get("text") ?? ""),
          website: String(f.get("pw_hp_rv") ?? ""),
        },
      });
      setStatus("sent");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
      requestAnimationFrame(() => alertRef.current?.focus());
    }
  }

  if (status === "sent") {
    return (
      <div className="rvSent" role="status">
        <span aria-hidden="true">✓</span>
        <h3>Thank you for your review!</h3>
        <p>It will appear on the site once our team has approved it.</p>
      </div>
    );
  }

  return (
    <form className="rvForm card" onSubmit={onSubmit} noValidate={false}>
      <h3>Share your feedback</h3>
      <fieldset className="rvPick">
        <legend>Your rating</legend>
        <div className="rvPickRow" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= shown ? "on" : ""} onMouseEnter={() => setHover(n)}>
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
              <span aria-hidden="true">★</span>
              <span className="srOnly">{n} star{n > 1 ? "s" : ""}</span>
            </label>
          ))}
          <em aria-live="polite">{LABELS[shown]}</em>
        </div>
      </fieldset>
      <label className="ctField">
        <span>Your name</span>
        <input name="name" required minLength={2} maxLength={60} autoComplete="name" />
      </label>
      <label className="ctField">
        <span>Your feedback</span>
        <textarea name="text" required minLength={10} maxLength={1000} rows={4} placeholder="What did your little one think?" />
      </label>
      <div className="rvHp" aria-hidden="true">
        <label htmlFor="rv-hp">Leave this empty</label>
        <input id="rv-hp" name="pw_hp_rv" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" />
      </div>
      {error ? (
        <p className="rvAlert" role="alert" tabIndex={-1} ref={alertRef}>
          {error}
        </p>
      ) : null}
      <button className="btn" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit review"}
      </button>
      <p className="ctFine">Reviews are checked before they appear. We only show your name, never your email.</p>
    </form>
  );
}
