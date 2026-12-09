import { allowMethods, proxyBackend } from "../../server/backendProxy.js";

const allowedCatalogRoutes = new Set([
  "archives",
  "instruments",
  "research-areas",
  "videos",
]);

function isAllowedCatalogPath(segments) {
  if (segments.length === 1) return allowedCatalogRoutes.has(segments[0]);
  return segments.length === 2
    && segments[0] === "instruments"
    && /^[a-z0-9_-]{1,80}$/.test(segments[1]);
}

export default async function handler(request, response) {
  if (!allowMethods(request, response, ["GET"])) return;

  const segments = Array.isArray(request.query?.path)
    ? request.query.path
    : typeof request.query?.path === "string"
      ? [request.query.path]
      : [];
  if (segments.some((segment) => typeof segment !== "string") || !isAllowedCatalogPath(segments)) {
    response.status(404).json({ message: "Catalog resource not found." });
    return;
  }

  const path = `/api/catalog/${segments.map(encodeURIComponent).join("/")}`;
  return proxyBackend(request, response, { path });
}
