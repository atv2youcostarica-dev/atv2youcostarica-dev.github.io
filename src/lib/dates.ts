import { site } from "@/config/site";

/** Calendar dates are handled as "YYYY-MM-DD" strings in Costa Rica time to avoid timezone drift. */
export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function todayInCostaRica(now = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: site.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function toUtcMidnight(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y!, (m ?? 1) - 1, d ?? 1);
}

export function isValidIsoDate(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const date = new Date(toUtcMidnight(iso));
  return date.toISOString().slice(0, 10) === iso;
}

/**
 * Rental days between delivery and return dates. Return date is not counted as an extra day
 * (Nov 3 to Nov 5 = 2 days). OPEN QUESTION: confirm against handover and return times.
 */
export function rentalDays(start: string, end: string): number {
  return Math.round((toUtcMidnight(end) - toUtcMidnight(start)) / 86_400_000);
}

export function addDays(iso: string, days: number): string {
  return new Date(toUtcMidnight(iso) + days * 86_400_000).toISOString().slice(0, 10);
}

export function formatDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-CR" : "en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(toUtcMidnight(iso)));
}
