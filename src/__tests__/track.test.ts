import { describe, expect, it } from "vitest";
import { beginCheckoutEvent, itemEvent, once, purchaseEvent, trackBeginCheckout, trackViewItem } from "@/lib/track";

const memory = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe("tracking", () => {
  it("runs a once-only action a single time per key", () => {
    const store = memory();
    let n = 0;
    expect(once("a", () => n++, store)).toBe(true);
    expect(once("a", () => n++, store)).toBe(false);
    expect(once("b", () => n++, store)).toBe(true);
    expect(n).toBe(2);
  });

  it("builds a GA4 purchase from an order", () => {
    const e = purchaseEvent({
      number: "PW-100100",
      total: 52,
      shippingCost: 12,
      lines: [{ id: "boy-kit", name: "Boy kit", size: "4", q: 1, unitPrice: 40 }],
    });
    expect(e.ecommerce).toMatchObject({ transaction_id: "PW-100100", value: 52, currency: "USD", shipping: 12 });
    expect(e.ecommerce.items[0]).toMatchObject({ item_id: "boy-kit", price: 40, quantity: 1, item_variant: "4" });
  });

  it("builds a GA4 begin_checkout from the basket", () => {
    const e = beginCheckoutEvent([
      { id: "kit-boy", name: "Boy Shirt Kit", size: "8", q: 2, unitPrice: 40 },
      { id: "kit-girl", name: "Girl Shirt Kit", size: "6", q: 1, unitPrice: 40 },
      { id: "kit-boy", name: "Boy Shirt Kit", size: "5", q: 1, unitPrice: 40 },
    ]);
    expect(e).toMatchObject({ checkout_value: 160, item_ids: "kit-boy,kit-girl" });
    expect(e.ecommerce).toMatchObject({ value: 160, currency: "USD" });
    expect(e.ecommerce.items[0]).toMatchObject({ item_id: "kit-boy", item_variant: "8", price: 40, quantity: 2 });
  });

  it("sends begin_checkout once per basket", () => {
    const store = memory();
    const basket = [{ id: "kit-boy", name: "Boy Shirt Kit", size: "8", q: 1, unitPrice: 40 }];
    expect(trackBeginCheckout(basket, store)).toBe(true);
    expect(trackBeginCheckout(basket, store)).toBe(false);
    expect(trackBeginCheckout([{ ...basket[0], q: 2 }], store)).toBe(true);
    expect(trackBeginCheckout([], store)).toBe(false);
  });

  it("builds view_item and add_to_cart payloads", () => {
    const view = itemEvent({ id: "kit-girl", name: "Girl Shirt Kit", unitPrice: 40 });
    expect(view).toMatchObject({ item_value: 40, item_ids: "kit-girl", ecommerce: { value: 40, currency: "USD" } });
    expect(view.ecommerce.items[0]).not.toHaveProperty("item_variant");
    const add = itemEvent({ id: "kit-boy", name: "Boy Shirt Kit", unitPrice: 40, size: "8", q: 2 });
    expect(add.item_value).toBe(80);
    expect(add.ecommerce.items[0]).toMatchObject({ item_variant: "8", quantity: 2, price: 40 });
  });

  it("sends view_item once per kit", () => {
    const store = memory();
    const kit = { id: "kit-girl", name: "Girl Shirt Kit", unitPrice: 40 };
    expect(trackViewItem(kit, 0, store)).toBe(true);
    expect(trackViewItem(kit, 0, store)).toBe(false);
    expect(trackViewItem({ ...kit, id: "kit-boy" }, 80, store)).toBe(true);
  });
});
