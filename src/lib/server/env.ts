import "server-only";
import { readDataGovApiKey } from "@/lib/ogd/env";

/**
 * Read the OGD API key from the server environment.
 *
 * The key must never be imported into a client component, returned from an API
 * response, logged, or placed in a `NEXT_PUBLIC_*` variable.
 */
export function getDataGovApiKey(): string | undefined {
  return readDataGovApiKey(process.env);
}
