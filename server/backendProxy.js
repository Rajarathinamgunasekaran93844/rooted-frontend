import { Buffer } from "node:buffer";
import process from "node:process";

const upstreamTimeoutMilliseconds = 15_000;
const maximumJsonBodyBytes = 16 * 1024;

export function allowMethods(request, response, allowedMethods) {
  response.setHeader("Cache-Control", "no-store");
  if (allowedMethods.includes(request.method)) return true;
  response.setHeader("Allow", allowedMethods.join(", "));
  response.status(405).json({ message: "Method not allowed." });
  return false;
}

export async function proxyBackend(request, response, {
  path,
  method = request.method,
  body,
  binary = false,
  webhook = false,
} = {}) {
  response.setHeader("Cache-Control", "no-store");

  const backendUrl = process.env.ROOTED_BACKEND_URL;
  const proxyToken = process.env.ROOTED_API_PROXY_TOKEN;
  if (!backendUrl || (!webhook && !proxyToken)) {
    response.status(503).json({ message: "Music service is not configured." });
    return;
  }

  let target;
  try {
    target = new URL(path, backendUrl);
    const isLocalDevelopment = ["localhost", "127.0.0.1", "::1"].includes(target.hostname);
    if (target.protocol !== "https:" && !(isLocalDevelopment && target.protocol === "http:")) {
      response.status(503).json({ message: "Music service is not configured." });
      return;
    }
  } catch {
    response.status(503).json({ message: "Music service is not configured." });
    return;
  }

  const headers = {
    Accept: binary ? "audio/mpeg, application/json" : "application/json",
  };
  if (!webhook) headers["X-Rooted-Proxy-Token"] = proxyToken;
  for (const name of ["idempotency-key", "x-music-order-token"]) {
    const value = request.headers[name];
    if (value) headers[name] = value;
  }
  if (webhook) {
    const signature = request.headers["x-razorpay-signature"];
    const eventId = request.headers["x-razorpay-event-id"];
    if (signature) headers["X-Razorpay-Signature"] = signature;
    if (eventId) headers["X-Razorpay-Event-Id"] = eventId;
    headers["Content-Type"] = "application/json";
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (Buffer.isBuffer(body) && body.byteLength > 1024 * 1024) {
    response.status(413).json({ message: "Webhook payload is too large." });
    return;
  }
  if (typeof body === "string" && Buffer.byteLength(body, "utf8") > maximumJsonBodyBytes) {
    response.status(413).json({ message: "Request body is too large." });
    return;
  }

  try {
    const upstream = await fetch(target, {
      method,
      headers,
      body: method === "GET" || method === "HEAD" ? undefined : body,
      redirect: "error",
      signal: AbortSignal.timeout(upstreamTimeoutMilliseconds),
    });

    response.status(upstream.status);
    for (const headerName of ["content-type", "content-disposition", "cache-control", "retry-after"]) {
      const headerValue = upstream.headers.get(headerName);
      if (headerValue) response.setHeader(headerName, headerValue);
    }
    response.setHeader("Cache-Control", "no-store");
    if (binary && upstream.ok) {
      response.end(Buffer.from(await upstream.arrayBuffer()));
    } else {
      response.end(await upstream.text());
    }
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    response.status(timedOut ? 504 : 502).json({
      message: "Music service is temporarily unavailable.",
    });
  }
}

export async function readRawBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 1024 * 1024) throw new Error("Webhook payload is too large.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export function jsonBody(request) {
  if (!request.body || typeof request.body !== "object" || Array.isArray(request.body)) return null;
  return JSON.stringify(request.body);
}
