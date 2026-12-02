/**
 * Abandoned-checkout capture: once the shopper has typed a valid email, the checkout saves
 * what they have entered so far (and the basket) to the API, so the store can follow up if
 * they don't pay. One record per browser tab session; nothing is sent before a valid email.
 */

import { api } from "./api";

const SID_KEY = "pw:lead-sid";

/** A random id for this tab session (sessionStorage: gone when the tab closes). */
export function leadSessionId(): string {
  try {
    let id = sessionStorage.getItem(SID_KEY);
    if (!id) {
      id = (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^\w-]/g, "");
      if (id.length < 16) id = id.padEnd(16, "0");
      sessionStorage.setItem(SID_KEY, id);
    }
    return id;
  } catch {
    return "";
  }
}

export type LeadPayload = {
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  city?: string;
  state?: string;
  items: { sku: string; name: string; size: string; qty: number }[];
};

/** Fire and forget: a failed save never shows an error or blocks the shopper. */
export async function saveLead(p: LeadPayload, honeypot = ""): Promise<void> {
  const sessionId = leadSessionId();
  if (!sessionId) return;
  try {
    await api("/v1/checkout/leads", { method: "POST", body: { sessionId, ...p, website: honeypot }, timeoutMs: 6_000 });
  } catch {
    /* ignore */
  }
}
