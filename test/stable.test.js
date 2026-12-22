import assert from "node:assert/strict";
import test from "node:test";
import { stabilizeStats, statsUnchanged } from "../src/stable.js";

const base = {
  generatedAt: "2026-12-22T00:00:00.000Z",
  totals: { stars: 253, latestPushAt: "2026-12-22T00:00:00.000Z" },
  contributions: { year: 2026, totalContributions: 5812, to: "2026-12-22T00:00:00.000Z" },
};

test("stats differing only by timestamps are unchanged", () => {
  const next = {
    ...base,
    totals: { ...base.totals, latestPushAt: "2026-12-23T00:00:00.000Z" },
    generatedAt: "2026-12-23T00:00:00.000Z",
    contributions: { ...base.contributions, to: "2026-12-23T00:00:00.000Z" },
  };
  assert.equal(statsUnchanged(base, next), true);
  assert.equal(stabilizeStats(base, next).generatedAt, base.generatedAt);
  const changed = { ...next, totals: { stars: 254 } };
  assert.equal(statsUnchanged(base, changed), false);
});
