// Keep generated files byte-identical when nothing but timestamps changed,
// so the daily workflow does not create an empty bot commit.
function withoutTimestamps(stats) {
  if (!stats || typeof stats !== "object") return stats;
  const clone = JSON.parse(JSON.stringify(stats));
  delete clone.generatedAt;
  if (clone.contributions) delete clone.contributions.to;
  return clone;
}

export function statsUnchanged(previous, next) {
  if (!previous || !next) return false;
  return JSON.stringify(withoutTimestamps(previous)) === JSON.stringify(withoutTimestamps(next));
}

export function stabilizeStats(previous, next) {
  if (!statsUnchanged(previous, next)) return next;
  const stabilized = { ...next, generatedAt: previous.generatedAt };
  if (next.contributions && previous.contributions) {
    stabilized.contributions = { ...next.contributions, to: previous.contributions.to };
  }
  return stabilized;
}
