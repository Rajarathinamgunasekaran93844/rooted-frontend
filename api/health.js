import { allowMethods, proxyBackend } from "../server/backendProxy.js";

export default async function handler(request, response) {
  if (!allowMethods(request, response, ["GET"])) return;
  return proxyBackend(request, response, { path: "/api/health" });
}
