import type { Metadata } from 'next';
import Home from '../page';
import { LaunchExperience } from '@/components/LaunchExperience';
import { pageContext, type PageProps } from '@/lib/page';

export const metadata: Metadata = {
  title: 'Mandir Triloki Dhaam — Launch',
  robots: { index: false, follow: false },
};

export default async function LaunchPage(props: PageProps) {
  const { lang } = await pageContext(props);
  return <LaunchExperience lang={lang}><Home {...props} /></LaunchExperience>;
}
