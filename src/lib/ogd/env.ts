/**
 * Pure OGD environment reader.
 *
 * This module has no `server-only` import so the key-loading rules can be unit
 * tested in Node. Only the server-only wrapper passes the real environment in.
 */
export type OgdEnvironment = {
  readonly DATA_GOV_IN_API_KEY?: string;
  readonly [name: string]: string | undefined;
};

/**
 * Return a usable OGD key, or `undefined` when it is missing or blank.
 *
 * Only `DATA_GOV_IN_API_KEY` is read. A client-exposed variant such as
 * `NEXT_PUBLIC_DATA_GOV_IN_API_KEY` is deliberately ignored.
 */
export function readDataGovApiKey(
  env: OgdEnvironment,
): string | undefined {
  const value = env.DATA_GOV_IN_API_KEY;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
