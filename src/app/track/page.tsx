import type { Metadata } from "next";
import CartDrawer from "@/components/CartDrawer";
import Header from "@/components/Header";
import ReviewsStrip from "@/components/ReviewsStrip";
import Track from "@/components/Track";
import { Footer, Promo } from "@/components/sections";
import { getCatalog } from "@/lib/catalog.server";
import { ShopProvider } from "@/store/ShopProvider";
import "@/styles/playweary.css";

export const metadata: Metadata = {
  title: "Track your order",
  alternates: { canonical: "/track" },
  robots: { index: false, follow: false },
};

export default async function TrackPage() {
  const catalog = await getCatalog();
  return (
    <ShopProvider catalog={catalog}>
      <Promo />
      <Header />
      <CartDrawer />
      <Track />
      <ReviewsStrip limit={3} offset={4} headingId="tr-reviews" />
      <Footer />
    </ShopProvider>
  );
}
