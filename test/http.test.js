import assert from "node:assert/strict";
import test from "node:test";
import { fetchJson } from "../src/http.js";

function fakeResponse(status, body = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: String(status),
    headers: new Headers(),
    text: async () => JSON.stringify(body),
  };
}

test("fetchJson retries transient 5xx responses with backoff", async () => {
  let calls = 0;
  const delays = [];
  const result = await fetchJson("https://api.github.com/example", {
    fetchImpl: async () => {
      calls += 1;
      return calls < 3 ? fakeResponse(503) : fakeResponse(200, { ok: true });
    },
    sleepImpl: async (ms) => delays.push(ms),
  });
  assert.equal(calls, 3);
  assert.deepEqual(delays, [500, 1000]);
  assert.deepEqual(result.data, { ok: true });
});
