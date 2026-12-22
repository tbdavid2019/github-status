import assert from "node:assert/strict";
import test from "node:test";
import { getConfig } from "../src/env.js";

test("getConfig uses the repository owner so a fork needs no configuration", () => {
  const names = ["TARGET_LOGIN", "GITHUB_REPOSITORY_OWNER", "GITHUB_REPOSITORY"];
  const previous = Object.fromEntries(names.map((name) => [name, process.env[name]]));

  try {
    for (const name of names) delete process.env[name];
    assert.throws(() => getConfig(), /TARGET_LOGIN/);
    process.env.GITHUB_REPOSITORY_OWNER = "someone-else";
    const config = getConfig();
    assert.equal(config.targetLogin, "someone-else");
    assert.equal(config.includeForks, true);
    assert.equal(config.maxLanguageRepos, 0);
    assert.deepEqual(config.excludeLanguages, ["Fluent"]);
  } finally {
    for (const name of names) {
      if (previous[name] === undefined) delete process.env[name];
      else process.env[name] = previous[name];
    }
  }
});
