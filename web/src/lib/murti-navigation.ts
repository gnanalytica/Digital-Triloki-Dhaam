/** Ignore short or mostly vertical gestures so browsing never fights page scroll. */
export function murtiSwipeStep(dx: number, dy: number): -1 | 0 | 1 {
  if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy) * 1.4) return 0;
  return dx < 0 ? 1 : -1;
}
