import type { MediaId } from "@/config/media";

/** Published whole-dollar amounts for display; final pricing is confirmed manually. */
export type Usd = number;

export type RatePackage = {
  /** Exact rental length this package price applies to. */
  days: number;
  price: Usd;
};

export type RateTable = {
  currency: "USD";
  /** Per-day rate for rentals shorter than the first package. */
  dailyRate: Usd;
  /** Fixed-length packages (weekly, monthly...). Sorted ascending by days. */
  packages: RatePackage[];
  /** False while the rate is a reference figure awaiting business confirmation. */
  confirmed: boolean;
};

export type AtvModel = {
  slug: string;
  /** Key under "models" in messages/{en,es}.json for name, tagline, description and specs. */
  messageKey: "kymco" | "kodiak" | "hondaRancher";
  brand: string;
  model: string;
  mediaId: MediaId;
  galleryIds: MediaId[];
  rates: RateTable;
  sortOrder: number;
  active: boolean;
};
