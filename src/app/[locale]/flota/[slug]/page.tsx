import ModelPage, { generateMetadata as modelMetadata } from "../../fleet/[slug]/page";
import { routing } from "@/i18n/routing";
import { getModelSlugs } from "@/lib/fleet/catalog";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getModelSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata(props: Parameters<typeof modelMetadata>[0]) {
  return modelMetadata(props);
}

export default ModelPage;
