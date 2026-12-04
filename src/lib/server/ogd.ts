import "server-only";
import { handleOgdRequest } from "@/lib/ogd/handler";
import { getDataGovApiKey } from "@/lib/server/env";

/**
 * Server-only entry point for the OGD route. This is the only place that
 * combines the request handler with the server environment.
 */
export function handleVerifiedOgdRequest(
  request: Request,
  resourceId: string,
): Promise<Response> {
  return handleOgdRequest(request, {
    resourceId,
    apiKey: getDataGovApiKey(),
  });
}
