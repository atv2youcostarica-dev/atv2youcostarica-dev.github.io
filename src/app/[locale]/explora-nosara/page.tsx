import { generateMetadata as pageMetadata } from "../explore-nosara/page";

export { default } from "../explore-nosara/page";

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]) {
  return pageMetadata(props);
}
