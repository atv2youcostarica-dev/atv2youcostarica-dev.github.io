import { generateMetadata as pageMetadata } from "../booking/page";

export { default } from "../booking/page";

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]) {
  return pageMetadata(props);
}
