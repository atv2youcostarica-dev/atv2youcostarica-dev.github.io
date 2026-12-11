import { generateMetadata as pageMetadata } from "../contact/page";

export { default } from "../contact/page";

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]) {
  return pageMetadata(props);
}
