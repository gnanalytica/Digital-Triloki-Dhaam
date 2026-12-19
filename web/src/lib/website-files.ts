import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const extensions = {
  gallery: ['.jpg', '.jpeg', '.png'],
  flyers: ['.jpg', '.jpeg'],
  'hindi-lessons': ['.pdf', '.jpg', '.jpeg', '.png'],
  'hindu-basics': ['.pdf', '.jpg', '.jpeg', '.png'],
  'hindi-curriculum': ['.pdf'],
  'hindi-basics-books': ['.pdf'],
  'hindu-dharma-books': ['.pdf'],
} as const;

export type WebsiteFolder = keyof typeof extensions;
export type WebsiteFile = { title: string; href: string; contentHash?: string };
export type WebsiteFiles = Record<WebsiteFolder, WebsiteFile[]>;

const hashes = new Map<string, { stamp: string; hash: string }>();
function contentHash(filename: string): string {
  const stats = statSync(filename);
  const stamp = `${stats.mtimeMs}:${stats.ctimeMs}:${stats.size}`;
  const cached = hashes.get(filename);
  if (cached?.stamp === stamp) return cached.hash;
  const hash = createHash('sha256').update(readFileSync(filename)).digest('hex');
  hashes.set(filename, { stamp, hash });
  return hash;
}

export function getWebsiteFiles(root = path.join(process.cwd(), 'public', 'website')): WebsiteFiles {
  function readFolder(folder: WebsiteFolder): WebsiteFile[] {
    let entries;
    try {
      entries = readdirSync(path.join(root, folder), { withFileTypes: true });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
    const allowed: readonly string[] = extensions[folder];
    return entries
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.') && allowed.includes(path.extname(entry.name).toLowerCase()))
      .map((entry) => ({
        title: entry.name.slice(0, -path.extname(entry.name).length),
        href: `/website/${folder}/${encodeURIComponent(entry.name)}`,
        ...(folder === 'flyers' || path.extname(entry.name).toLowerCase() === '.pdf' ? { contentHash: contentHash(path.join(root, folder, entry.name)) } : {}),
      }))
      .sort((a, b) => a.title.localeCompare(b.title, 'nl', { numeric: true }));
  }
  return {
    gallery: readFolder('gallery'),
    flyers: readFolder('flyers'),
    'hindi-lessons': readFolder('hindi-lessons'),
    'hindu-basics': readFolder('hindu-basics'),
    'hindi-curriculum': readFolder('hindi-curriculum'),
    'hindi-basics-books': readFolder('hindi-basics-books'),
    'hindu-dharma-books': readFolder('hindu-dharma-books'),
  };
}
