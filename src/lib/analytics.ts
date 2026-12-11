/**
 * Conversion events. Pushed to window.dataLayer, which GA4 (gtag) reads once the
 * visitor has accepted analytics cookies. Calling track() before consent is safe:
 * events sit in the dataLayer and are never sent without the GA script.
 */
export type AnalyticsEvent =
  | "book_now_click"
  | "whatsapp_click"
  | "contact_submit";

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
