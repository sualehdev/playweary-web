import { describe, expect, it } from "vitest";
import { interleave, SAMPLE_REVIEWS, summarize } from "@/content/reviews";

describe("reviews", () => {
  it("has 15 sample reviews per kit with valid ratings", () => {
    expect(SAMPLE_REVIEWS.filter((r) => r.kit === "boy")).toHaveLength(15);
    expect(SAMPLE_REVIEWS.filter((r) => r.kit === "girl")).toHaveLength(15);
    expect(SAMPLE_REVIEWS.every((r) => r.rating >= 1 && r.rating <= 5 && r.source === "sample")).toBe(true);
    expect(new Set(SAMPLE_REVIEWS.map((r) => r.id)).size).toBe(30);
  });
  it("summarises to one decimal and handles empty", () => {
    expect(summarize([])).toEqual({ average: 0, count: 0 });
    const two = SAMPLE_REVIEWS.slice(0, 2).map((r, i) => ({ ...r, rating: i ? 4 : 5 }));
    expect(summarize(two)).toEqual({ average: 4.5, count: 2 });
  });
  it("interleaves kits", () => {
    const mixed = interleave(SAMPLE_REVIEWS);
    expect(mixed.slice(0, 4).map((r) => r.kit)).toEqual(["boy", "girl", "boy", "girl"]);
    expect(mixed).toHaveLength(30);
  });
});
