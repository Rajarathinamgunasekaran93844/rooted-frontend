import { allowMethods, jsonBody, proxyBackend } from "../../server/backendProxy.js";

export const config = { api: { bodyParser: { sizeLimit: "16kb" } } };

export default async function handler(request, response) {
  if (!allowMethods(request, response, ["POST"])) return;
  const body = jsonBody(request);
  if (!body) {
    response.status(400).json({ message: "A JSON object is required." });
    return;
  }
  return proxyBackend(request, response, {
    path: "/api/music/downloads",
    body,
    binary: true,
  });
}
