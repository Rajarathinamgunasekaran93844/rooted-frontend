import { allowMethods, proxyBackend } from "../../server/backendProxy.js";

export default async function handler(request, response) {
  if (!allowMethods(request, response, ["GET"])) return;
  const instrumentSlug = request.query?.instrumentSlug;
  const soundNumber = Number(request.query?.soundNumber);
  if (typeof instrumentSlug !== "string" || !/^[a-z0-9_]{1,80}$/.test(instrumentSlug)
      || !Number.isInteger(soundNumber) || soundNumber < 1 || soundNumber > 20) {
    response.status(400).json({ message: "A valid music track is required." });
    return;
  }
  const path = `/api/music/tracks?instrumentSlug=${encodeURIComponent(instrumentSlug)}&soundNumber=${soundNumber}`;
  return proxyBackend(request, response, { path });
}
