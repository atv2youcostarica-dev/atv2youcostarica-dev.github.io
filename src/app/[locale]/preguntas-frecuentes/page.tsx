import { generateMetadata as pageMetadata } from "../faqs/page";

export { default } from "../faqs/page";

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]) {
  return pageMetadata(props);
}
