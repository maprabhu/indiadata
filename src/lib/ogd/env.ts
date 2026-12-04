/**
 * Pure OGD environment reader.
 *
 * This module has no `server-only` import so the key-loading rules can be unit
 * tested in Node. Only the server-only wrapper passes the real environment in.
 */
export type OgdEnvironment = {
  readonly DATA_GOV_IN_API_KEY?: string;
  readonly VERCEL_ENV?: string;
  readonly OGD_ALLOW_PREVIEW_KEY?: string;
  readonly [name: string]: string | undefined;
};

/**
 * Return a usable OGD key, or `undefined` when it is missing or blank.
 *
 * Only `DATA_GOV_IN_API_KEY` is read. A client-exposed variant such as
 * `NEXT_PUBLIC_DATA_GOV_IN_API_KEY` is deliberately ignored.
 *
 * Vercel Preview deployments are refused a key unless the deployment explicitly
 * opts in with `OGD_ALLOW_PREVIEW_KEY=true`. This is defence in depth: the
 * production key must be scoped to Production in Vercel, but if its scope is
 * ever misconfigured, a Preview deployment still fails closed with
 * `LIVE_DATA_UNAVAILABLE` instead of spending the production quota.
 */
export function readDataGovApiKey(
  env: OgdEnvironment,
): string | undefined {
  const isVercelPreview = env.VERCEL_ENV?.trim().toLowerCase() === "preview";
  const previewAllowed = env.OGD_ALLOW_PREVIEW_KEY?.trim().toLowerCase() === "true";
  if (isVercelPreview && !previewAllowed) return undefined;

  const value = env.DATA_GOV_IN_API_KEY;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
