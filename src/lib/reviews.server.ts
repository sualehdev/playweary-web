/**
 * Server-only: all reviews for a page render = approved customer reviews from the
 * API (newest first) followed by the launch sample reviews. Cached under the
 * "reviews" tag; the API expires it when an admin approves a review. Never throws.
 */

import { API_URL } from "./api";
import { interleave, SAMPLE_REVIEWS, type Review } from "@/content/reviews";

export const REVIEWS_TAG = "reviews";

type ApiReview = { id: string; kit: "boy" | "girl"; name: string; rating: number; text: string; date: string };

async function customerReviews(): Promise<Review[]> {
  if (!API_URL) return [];
  try {
    const res = await fetch(`${API_URL}/v1/reviews`, {
      cache: "force-cache",
      next: { tags: [REVIEWS_TAG], revalidate: 300 },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as ApiReview[];
    return rows.map((r) => ({ ...r, source: "customer" as const }));
  } catch {
    return [];
  }
}

export async function getReviews(): Promise<{ all: Review[]; customer: Review[] }> {
  const customer = await customerReviews();
  return { all: [...customer, ...interleave(SAMPLE_REVIEWS)], customer };
}
