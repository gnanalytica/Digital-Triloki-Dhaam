import { readFileSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LESSON_BLOGS } from '@/lib/lesson-blogs';
import { tr } from '@/lib/i18n';
import { isLang } from '@/lib/types';
import { translateBlog } from '@/lib/blog-translations';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LESSON_BLOGS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const blog = LESSON_BLOGS.find((item) => item.slug === slug);
  return blog && isLang(lang) ? { title: tr(lang).L(blog.title) } : {};
}

export default async function BlogPage({ params }: Props) {
  const { lang, slug } = await params;
  const blog = LESSON_BLOGS.find((item) => item.slug === slug);
  if (!blog || !isLang(lang)) notFound();
  const T = tr(lang);
  const content = translateBlog(readFileSync(path.join(process.cwd(), 'src/data/lesson-blogs', `${blog.slug}.html`), 'utf8'), blog.slug, lang);
  return (
    <main id="main" className="blog-page">
      <div className="wrap">
        <Link className="blog-back" href={`/${lang}/lessons#student-corner`}>← {T.t('blog_back')}</Link>
        <article className="blog-content">
          <header><h1>{T.L(blog.title)}</h1><div className="badge">{T.L(blog.date)}{blog.startTime && ` · ${T.t('from')} ${blog.startTime}`}</div></header>
          <div lang={lang} dangerouslySetInnerHTML={{ __html: content }} />
        </article>
      </div>
    </main>
  );
}
