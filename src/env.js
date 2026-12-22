import { resolve } from "node:path";


function readBoolean(name, fallback) {
  const raw = process.env[name];
  if (raw == null || raw === "") return fallback;
  const value = String(raw).trim().toLowerCase();
  if (["1", "true", "yes", "y", "on"].includes(value)) return true;
  if (["0", "false", "no", "n", "off"].includes(value)) return false;
  throw new Error(`Invalid boolean environment variable ${name}=${raw}`);
}

function readInteger(name, fallback, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) {
  const raw = process.env[name];
  if (raw == null || raw === "") return fallback;
  const value = Number.parseInt(raw, 10);
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`Invalid integer environment variable ${name}=${raw}`);
  }
  return value;
}

function readList(name, fallback = []) {
  const raw = process.env[name];
  if (raw == null) return [...fallback];
  return raw.split(",").map((v) => v.trim()).filter(Boolean);
}

function readOwnerFromRepository(repository) {
  if (!repository) return "";
  const [owner] = String(repository).split("/");
  return owner || "";
}

export function getConfig() {
  const targetLogin =
    process.env.TARGET_LOGIN ||
    process.env.GITHUB_REPOSITORY_OWNER ||
    readOwnerFromRepository(process.env.GITHUB_REPOSITORY) ||
    "";
  if (!targetLogin) {
    throw new Error("Set TARGET_LOGIN, or run in GitHub Actions so the repository owner can be detected.");
  }

  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";

  return {
    targetLogin,
    token,
    outputDir: resolve(process.cwd(), process.env.OUTPUT_DIR || "generated"),
    includeForks: readBoolean("INCLUDE_FORKS", true),
    includeArchived: readBoolean("INCLUDE_ARCHIVED", true),
    // 0 means every selected repository.
    maxLanguageRepos: readInteger("MAX_LANGUAGE_REPOS", 0, { min: 0, max: 5000 }),
    languageConcurrency: readInteger("LANGUAGE_CONCURRENCY", 8, { min: 1, max: 32 }),
    excludeLanguages: readList("EXCLUDE_LANGUAGES", ["Fluent"]),
    excludeRepos: readList("EXCLUDE_REPOS"),
    topLanguageCount: readInteger("TOP_LANGUAGE_COUNT", 8, { min: 1, max: 20 }),
    topRepoCount: readInteger("TOP_REPO_COUNT", 6, { min: 1, max: 20 }),
    allowGraphqlFailure: readBoolean("ALLOW_GRAPHQL_FAILURE", true),
  };
}
