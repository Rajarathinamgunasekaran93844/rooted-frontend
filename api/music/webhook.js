import { allowMethods, proxyBackend, readRawBody } from "../../server/backendProxy.js";

export const config = { api: { bodyParser: false } };

export default async function handler(request, response) {
  if (!allowMethods(request, response, ["POST"])) return;
  let rawBody;
  try {
    rawBody = await readRawBody(request);
  } catch {
    response.status(413).json({ message: "Webhook payload is too large." });
    return;
  }
  return proxyBackend(request, response, {
    path: "/api/music/webhook",
    body: rawBody,
    webhook: true,
  });
}
