import { generateMetadata as fleetMetadata } from "../fleet/page";

export { default } from "../fleet/page";

export async function generateMetadata(props: Parameters<typeof fleetMetadata>[0]) {
  return fleetMetadata(props);
}
