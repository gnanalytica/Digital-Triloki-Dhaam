import { pageSeo } from '@/lib/seo';
import { SectionRedirect } from '@/components/SectionRedirect';
import { notFound } from 'next/navigation';
import { LESSON_BLOGS } from '@/lib/lesson-blogs';
import { tr } from '@/lib/i18n';
import { isLang } from '@/lib/types';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LESSON_BLOGS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const blog = LESSON_BLOGS.find((item) => item.slug === slug);
  return blog && isLang(lang) ? { ...pageSeo(lang, 'learning', tr(lang).L(blog.title)), robots: { index: false, follow: true } } : {};
}

export default async function BlogPage({ params }: Props) {
  const { lang, slug } = await params;
  const blog = LESSON_BLOGS.find((item) => item.slug === slug);
  if (!blog || !isLang(lang)) notFound();
  return <SectionRedirect learning lang={lang} anchor={`blog-${slug}`} />;
}
