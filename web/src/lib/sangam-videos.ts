export const SANGAM_VIDEOS = [
  'qUuliSuiupg', 'O1-VO-RYVks', 'g730YUlJMRY', 'YQnuTHujHhM', 'E50Jrtjvw8E',
  'XQgmmxCr0gs', 'xjgPeApbx_M', 'IB-p0o2Kx_k', '98eBFOuFZOk', 'tibht9IXtF0',
  'pTmo0eQhIVM', '0UGTzMjJAb8', 'FM5toTNkMZ4', 'z6rJZnpN28g', 'I97idNzLqKg',
] as const;

export function adjacentSangamIndex(index: number, direction: -1 | 1): number {
  return adjacentVideoIndex(index, direction, SANGAM_VIDEOS.length);
}

export function adjacentVideoIndex(index: number, direction: -1 | 1, length: number): number {
  return (index + direction + length) % length;
}
