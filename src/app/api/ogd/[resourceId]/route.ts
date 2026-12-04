import { handleVerifiedOgdRequest } from "@/lib/server/ogd";

/**
 * Browser-facing OGD route.
 *
 * The browser calls only this IndiaData endpoint. The server adds the API key
 * to the upstream request; the key never reaches the browser.
 */
// The OGD endpoint refuses connections from Vercel's default iad1 (US East)
// serverless region. The Edge runtime executes at the nearest edge (bom1 in
// India), which is the network path the source accepts.
export const runtime = "edge";
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ resourceId: string }> },
) {
  const { resourceId } = await params;

  // The Edge runtime exposes the dynamic segment as a query parameter as well
  // as a path segment. Remove the framework-added copy so the handler validates
  // only caller-supplied parameters.
  const url = new URL(request.url);
  url.searchParams.delete("resourceId");
  const sanitized = new Request(url.toString(), {
    method: request.method,
    headers: request.headers,
  });

  return handleVerifiedOgdRequest(sanitized, resourceId);
}
