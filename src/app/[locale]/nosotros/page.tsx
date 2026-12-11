import { generateMetadata as pageMetadata } from "../about/page";

export { default } from "../about/page";

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]) {
  return pageMetadata(props);
}
