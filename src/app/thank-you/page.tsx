import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ReviewsStrip from "@/components/ReviewsStrip";
import ThankYou from "@/components/ThankYou";

export const metadata: Metadata = {
  title: "Thank you for your order",
  description: "Your Playweary order is in. Here is your order number and when to expect your kit.",
  alternates: { canonical: "/thank-you" },
};

export default async function ThankYouPage({ searchParams }: PageProps<"/thank-you">) {
  const { code } = await searchParams;
  return (
    <PageShell>
      <div className="wrap coMain">
        <ThankYou code={typeof code === "string" ? code : undefined} />
      </div>
      <ReviewsStrip limit={3} offset={6} heading="Join the happy families" headingId="ty-reviews" />
    </PageShell>
  );
}
