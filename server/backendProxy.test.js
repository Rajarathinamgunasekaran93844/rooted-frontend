import assert from "node:assert/strict";
import process from "node:process";
import test from "node:test";
import catalogHandler from "../api/catalog/[...path].js";
import healthHandler from "../api/health.js";

function makeResponse() {
  return {
    headers: {},
    statusCode: 200,
    body: "",
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(value) {
      this.body = JSON.stringify(value);
      return this;
    },
    end(value = "") {
      this.body = value;
    },
  };
}

function jsonUpstreamResponse(status, body) {
  return {
    status,
    headers: { get: (name) => name === "content-type" ? "application/json" : null },
    text: async () => JSON.stringify(body),
  };
}

async function withProxyEnvironment({ backendUrl, token }, callback) {
  const previous = {
    backendUrl: process.env.ROOTED_BACKEND_URL,
    token: process.env.ROOTED_API_PROXY_TOKEN,
    fetch: globalThis.fetch,
  };

  if (backendUrl === undefined) delete process.env.ROOTED_BACKEND_URL;
  else process.env.ROOTED_BACKEND_URL = backendUrl;
  if (token === undefined) delete process.env.ROOTED_API_PROXY_TOKEN;
  else process.env.ROOTED_API_PROXY_TOKEN = token;

  try {
    await callback();
  } finally {
    if (previous.backendUrl === undefined) delete process.env.ROOTED_BACKEND_URL;
    else process.env.ROOTED_BACKEND_URL = previous.backendUrl;
    if (previous.token === undefined) delete process.env.ROOTED_API_PROXY_TOKEN;
    else process.env.ROOTED_API_PROXY_TOKEN = previous.token;
    globalThis.fetch = previous.fetch;
  }
}

test("health proxy uses the selected deployment backend and secret token", async () => {
  await withProxyEnvironment({
    backendUrl: "https://testing-api.example",
    token: "testing-only-token",
  }, async () => {
    let target;
    let headers;
    globalThis.fetch = async (url, options) => {
      target = url.toString();
      headers = options.headers;
      return jsonUpstreamResponse(200, { status: "ok" });
    };

    const response = makeResponse();
    await healthHandler({ method: "GET", headers: {} }, response);

    assert.equal(target, "https://testing-api.example/api/health");
    assert.equal(headers["X-Rooted-Proxy-Token"], "testing-only-token");
    assert.equal(response.statusCode, 200);
    assert.deepEqual(JSON.parse(response.body), { status: "ok" });
  });
});

test("catalog proxy permits known routes and uses the selected backend", async () => {
  await withProxyEnvironment({
    backendUrl: "https://testing-api.example",
    token: "testing-only-token",
  }, async () => {
    let target;
    globalThis.fetch = async (url) => {
      target = url.toString();
      return jsonUpstreamResponse(200, [{ slug: "thudi" }]);
    };

    const response = makeResponse();
    await catalogHandler({
      method: "GET",
      headers: {},
      query: { path: ["instruments", "thudi"] },
    }, response);

    assert.equal(target, "https://testing-api.example/api/catalog/instruments/thudi");
    assert.equal(response.statusCode, 200);
    assert.deepEqual(JSON.parse(response.body), [{ slug: "thudi" }]);
  });
});

test("catalog proxy rejects unknown paths before contacting a backend", async () => {
  await withProxyEnvironment({
    backendUrl: "https://testing-api.example",
    token: "testing-only-token",
  }, async () => {
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      return jsonUpstreamResponse(200, {});
    };

    const response = makeResponse();
    await catalogHandler({ method: "GET", headers: {}, query: { path: ["subscriptions"] } }, response);

    assert.equal(called, false);
    assert.equal(response.statusCode, 404);
  });
});

test("proxy fails closed when its environment-specific token is missing", async () => {
  await withProxyEnvironment({
    backendUrl: "https://production-api.example",
  }, async () => {
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      return jsonUpstreamResponse(200, {});
    };

    const response = makeResponse();
    await healthHandler({ method: "GET", headers: {} }, response);

    assert.equal(called, false);
    assert.equal(response.statusCode, 503);
  });
});
