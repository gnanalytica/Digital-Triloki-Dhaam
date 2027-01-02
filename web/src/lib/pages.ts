/** Shared primary navigation keeps the header and footer in the same order. */
export const MAIN_NAV_ITEMS = [['', 'nav_home'], ['festivals', 'nav_calendar'], ['community', 'community_h'], ['learning', 'learning_title'], ['store', 'store_h']] as const;

/** Detailed pages and their shareable section anchors. */
export const PAGES = [
  { slug: 'privacy', anchor: 'privacy', label: 'privacy_h' },
  { slug: 'community', anchor: 'community', label: 'community_h' },
  { slug: 'store', anchor: 'puja', label: 'store_h' },
  { slug: 'contact', anchor: 'contact', label: 'contact_us' },
  { slug: 'visit', anchor: 'wegwijs', label: 'nav_visit' },
  { slug: 'festivals', anchor: 'jaar', label: 'nav_calendar' },
  { slug: 'knowledge', anchor: 'kennis', label: 'nav_learn' },
  { slug: 'lessons', anchor: 'lessen', label: 'les_nav' },
  { slug: 'join', anchor: 'samen', label: 'nav_join' },
  { slug: 'connect', anchor: 'volg', label: 'nav_connect' },
  { slug: 'donate', anchor: 'doneren', label: 'nav_donate' },
] as const;

/** Learning moved into its own space; preserve links into every resource. */
export function isLearningAnchor(anchor: string): boolean {
  return ['kennis', 'knowledge-corner', 'kids-corner', 'student-corner', 'hindi-schedule', 'sanatan-programmes', 'hindu-youth-connect', 'young-adults-sanatan-connect', 'sanatan-dharma-adults'].includes(anchor) || anchor.startsWith('blog-');
}
export function sectionHref(lang: string, anchor: string): string {
  const routes: Record<string, string> = {
    wegwijs: '', 'getting-there': '', 'visit-entry': '', 'visit-service': '', faq: '', binnen: '',
    jaar: 'festivals', 'festival-list': 'festivals', 'festival-details': 'festivals',
    community: 'community', people: '', 'core-team': 'community', samen: 'community', 'photos-gallery': 'community', sangam: 'community', volg: 'community', verbinden: 'community', 'volunteer-form': 'community',
    puja: 'store', 'route-services': 'store', 'route-contact': 'store',
    contact: 'contact', 'route-conversation': 'contact', 'contact-channels': 'contact',
    doneren: 'donate', lessen: 'learning', 'les-form': 'learning', 'learning-highlight': 'learning', learning: 'learning',
  };
  const route = isLearningAnchor(anchor) ? 'learning' : routes[anchor];
  return `/${lang}${route ? `/${route}` : ''}#${anchor}`;
}
