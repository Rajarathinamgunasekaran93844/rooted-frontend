import { allowMethods, proxyBackend } from "../../server/backendProxy.js";

export default async function handler(request, response) {
  if (!allowMethods(request, response, ["GET"])) return;
  const purchaseId = request.query?.purchaseId;
  if (typeof purchaseId !== "string" || !/^[0-9a-f-]{36}$/i.test(purchaseId)) {
    response.status(400).json({ message: "A valid purchase ID is required." });
    return;
  }
  const path = `/api/music/status?purchaseId=${encodeURIComponent(purchaseId)}`;
  return proxyBackend(request, response, { path });
}
