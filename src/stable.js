// Keep generated files byte-identical when nothing but timestamps changed,
// so the daily workflow does not create an empty bot commit.
function withoutTimestamps(stats) {
  if (!stats || typeof stats !== "object") return stats;
  const clone = JSON.parse(JSON.stringify(stats));
  delete clone.generatedAt;
  if (clone.contributions) delete clone.contributions.to;
  // The bot's own commit advances this repo's pushed_at, which would
  // otherwise make every run look changed forever.
  if (clone.totals) delete clone.totals.latestPushAt;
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
  if (next.totals && previous.totals) {
    stabilized.totals = { ...next.totals, latestPushAt: previous.totals.latestPushAt };
  }
  return stabilized;
}
