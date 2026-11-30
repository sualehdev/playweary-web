/** Pushes events to GTM's dataLayer. Safe on the server and when GTM is not loaded. */

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push({ event, ...data });
}

type KeyValueStore = Pick<Storage, "getItem" | "setItem">;

/** Runs `fn` once per key for this browser tab session. A refresh or back button can't repeat it. */
export function once(key: string, fn: () => void, store?: KeyValueStore): boolean {
  try {
    const s = store ?? sessionStorage;
    if (s.getItem(key)) return false;
    s.setItem(key, "1");
  } catch {
    /* storage blocked: better to fire than to lose the conversion */
  }
  fn();
  return true;
}

export type PurchaseOrder = {
  number: string;
  total: number;
  shippingCost: number;
  discount?: number;
  promoCode?: string | null;
  lines: { id: string; name: string; size: string; q: number; unitPrice: number }[];
};

/** The GA4 `purchase` event that Google Ads and Meta conversion tags hang off inside GTM. */
export function purchaseEvent(o: PurchaseOrder) {
  return {
    // flat copies, for tags that cannot read the ecommerce object
    order_value: o.total,
    item_ids: [...new Set(o.lines.map((l) => l.id))].join(","),
    ecommerce: {
      transaction_id: o.number,
      value: o.total,
      currency: "USD",
      shipping: o.shippingCost,
      ...(o.promoCode ? { coupon: o.promoCode, discount: o.discount } : {}),
      items: o.lines.map((l) => ({
        item_id: l.id,
        item_name: l.name,
        item_variant: l.size,
        price: l.unitPrice,
        quantity: l.q,
      })),
    },
  };
}

/** Sends `purchase` exactly once per order number. */
export function trackPurchase(o: PurchaseOrder, store?: KeyValueStore) {
  return once(
    "pw:purchase:" + o.number,
    () => {
      track("clear_ecommerce", { ecommerce: null });
      track("purchase", purchaseEvent(o));
    },
    store
  );
}

export type CheckoutBasket = { id: string; name: string; size: string; q: number; unitPrice: number }[];

/**
 * The GA4 `begin_checkout` event, shaped like `purchase` so GTM can reuse the same variables.
 * `value` is the items subtotal before shipping (the same number as ?value= in the checkout URL).
 */
export function beginCheckoutEvent(lines: CheckoutBasket) {
  const value = Math.round(lines.reduce((sum, l) => sum + l.unitPrice * l.q, 0) * 100) / 100;
  return {
    // flat copies, for tags that cannot read the ecommerce object
    checkout_value: value,
    item_ids: [...new Set(lines.map((l) => l.id))].join(","),
    ecommerce: {
      value,
      currency: "USD",
      items: lines.map((l) => ({
        item_id: l.id,
        item_name: l.name,
        item_variant: l.size,
        price: l.unitPrice,
        quantity: l.q,
      })),
    },
  };
}

/** Sends `begin_checkout` once per basket for this tab session (a refresh doesn't repeat it; a changed basket does). */
export function trackBeginCheckout(lines: CheckoutBasket, store?: KeyValueStore) {
  if (!lines.length) return false;
  const key = lines.map((l) => `${l.id}:${l.size}:${l.q}`).join("|");
  return once(
    "pw:begin_checkout:" + key,
    () => {
      track("clear_ecommerce", { ecommerce: null });
      track("begin_checkout", beginCheckoutEvent(lines));
    },
    store
  );
}

export type TrackedItem = { id: string; name: string; unitPrice: number; size?: string; q?: number };

/** GA4 `view_item` / `add_to_cart`: one kit, same shape as begin_checkout. `item_value` is price × quantity. */
export function itemEvent(item: TrackedItem) {
  const q = item.q ?? 1;
  const value = Math.round(item.unitPrice * q * 100) / 100;
  return {
    // flat copies, for tags that cannot read the ecommerce object
    item_value: value,
    item_ids: item.id,
    ecommerce: {
      value,
      currency: "USD",
      items: [
        {
          item_id: item.id,
          item_name: item.name,
          ...(item.size ? { item_variant: item.size } : {}),
          price: item.unitPrice,
          quantity: q,
        },
      ],
    },
  };
}

/** Sends `view_item` once per kit for this tab session (a refresh doesn't repeat it). `cartValue` is the basket at that moment. */
export function trackViewItem(item: TrackedItem, cartValue: number, store?: KeyValueStore) {
  return once(
    "pw:view_item:" + item.id,
    () => {
      track("clear_ecommerce", { ecommerce: null });
      track("view_item", { ...itemEvent(item), cart_value: Math.round(cartValue * 100) / 100 });
    },
    store
  );
}

/** Sends `add_to_cart` every time a kit goes into the basket. `cartValue` is the whole basket after the add. */
export function trackAddToCart(item: TrackedItem, cartValue: number) {
  track("clear_ecommerce", { ecommerce: null });
  track("add_to_cart", { ...itemEvent(item), cart_value: Math.round(cartValue * 100) / 100 });
}
