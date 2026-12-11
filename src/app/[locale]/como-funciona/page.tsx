import { generateMetadata as pageMetadata } from "../how-it-works/page";

export { default } from "../how-it-works/page";

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]) {
  return pageMetadata(props);
}
