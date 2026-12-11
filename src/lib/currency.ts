import type { Usd } from "@/lib/fleet/types";

export function formatUsd(amount: Usd): string {
  return `$${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}
