import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { LESSON_BLOGS } from './lesson-blogs';
import { translateBlog } from './blog-translations';
import type { Lang } from './types';

export function getLessonContent(lang: Lang) {
  return LESSON_BLOGS.map(({ slug }) => ({
    slug,
    html: translateBlog(readFileSync(path.join(process.cwd(), 'src/data/lesson-blogs', `${slug}.html`), 'utf8'), slug, lang),
  }));
}
