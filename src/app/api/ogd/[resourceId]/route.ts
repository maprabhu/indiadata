import { handleVerifiedOgdRequest } from "@/lib/server/ogd";

/**
 * Browser-facing OGD route.
 *
 * The browser calls only this IndiaData endpoint. The server adds the API key
 * to the upstream request; the key never reaches the browser.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Keep the upstream request close to the source. The default Vercel region is
// iad1 (US East); the OGD endpoint is in India.
export const preferredRegion = "bom1";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ resourceId: string }> },
) {
  const { resourceId } = await params;
  return handleVerifiedOgdRequest(request, resourceId);
}
