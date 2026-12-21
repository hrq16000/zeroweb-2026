/**
 * Baseline policy for visual regression.
 * A baseline is writable only when the caller explicitly requests --update.
 */
export function resolveVisualBaselineAction({ updateRequested, baselineExists }) {
  if (updateRequested) return "write";
  return baselineExists ? "compare" : "missing";
}
