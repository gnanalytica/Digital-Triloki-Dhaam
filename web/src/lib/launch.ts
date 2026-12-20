export const LAUNCH_SECONDS = 10;

/** Deadline-based countdown: sleeping tabs catch up instead of adding extra seconds. */
export function launchSecondsRemaining(deadline: number, now: number): number {
  return Math.min(LAUNCH_SECONDS, Math.max(0, Math.ceil((deadline - now) / 1000)));
}
