/** Keep one card per identical document; original file URLs remain available. */
export function uniqueResources<T extends { href: string; contentHash?: string }>(files: readonly T[], excludedHashes: readonly string[] = []): T[] {
  const seen = new Set(excludedHashes.map((hash) => `hash:${hash}`));
  return files.filter((file) => {
    const key = file.contentHash ? `hash:${file.contentHash}` : `url:${file.href}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
