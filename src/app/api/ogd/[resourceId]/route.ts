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
  return handleVerifiedOgdRequest(request, resourceId);
}
