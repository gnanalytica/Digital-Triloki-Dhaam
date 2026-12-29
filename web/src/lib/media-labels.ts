import type { Lang, Tr } from './types';

// Translate display captions only. Uploaded filenames and download URLs stay intact.
const CAPTIONS: Record<string, Tr> = {
  'krishna delivering gita to arjun': { nl: 'Krishna onderwijst Arjun in de Bhagavad Gita', en: 'Krishna delivering the Gita to Arjun', hi: 'अर्जुन को भगवद्गीता का उपदेश देते श्री कृष्ण' },
  'geeta lesson video': { nl: 'Gitales op video', en: 'Gita lesson video', hi: 'गीता के पाठ का वीडियो' },
  'teaching gita lessons to kids': { nl: 'Gitales voor kinderen', en: 'Teaching Gita lessons to children', hi: 'बच्चों को गीता की शिक्षा देते हुए' },
  'reciting shlokas together': { nl: 'Samen shloka’s reciteren', en: 'Reciting shlokas together', hi: 'मिलकर श्लोक पाठ करते हुए' },
  'kids chanting shlokas': { nl: 'Kinderen reciteren shloka’s', en: 'Children chanting shlokas', hi: 'श्लोक पाठ करते बच्चे' },
  'kids group photo with shields': { nl: 'Groepsfoto van kinderen met hun schilden', en: 'Children with their shields', hi: 'अपनी ढालों के साथ बच्चों की समूह तस्वीर' },
  'devotees making diya with kids': { nl: 'Bhakta’s maken diya’s met de kinderen', en: 'Devotees making diyas with children', hi: 'बच्चों के साथ दीये बनाते भक्त' },
  'kids making shield': { nl: 'Kinderen maken een schild', en: 'Children making shields', hi: 'ढाल बनाते बच्चे' },
  'kids group photo with diyas they made': { nl: 'Kinderen met hun zelfgemaakte diya’s', en: 'Children with the diyas they made', hi: 'अपने बनाए दीयों के साथ बच्चे' },
  'hindi alphabets': { nl: 'Het Hindi-alfabet', en: 'Hindi alphabet', hi: 'हिंदी वर्णमाला' },
  'cursus hindoe basics': { nl: 'Hindu Basics — januari 2023, les 1', en: 'Hindu Basics — January 2023, lesson 1', hi: 'Hindu Basics — जनवरी 2023, पाठ 1' },
  'cursus hindoe-basics': { nl: 'Hindu Basics — maart 2024', en: 'Hindu Basics — March 2024', hi: 'Hindu Basics — मार्च 2024' },
  'gita shlokas 1': { nl: 'Shloka’s uit de Bhagavad Gita — deel 1', en: 'Bhagavad Gita shlokas — part 1', hi: 'भगवद्गीता के श्लोक — भाग 1' },
};

export function mediaLabel(title: string, lang: Lang): string {
  const cleaned = title.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  const known = CAPTIONS[cleaned.toLowerCase()];
  if (known) return known[lang] || known.nl;
  const session = /^cursusdag (\d+)$/i.exec(cleaned);
  if (session) return { nl: `Hindu Basics — les ${session[1]}`, en: `Hindu Basics — lesson ${session[1]}`, hi: `Hindu Basics — पाठ ${session[1]}` }[lang];
  return cleaned;
}

export function galleryPhotoLabel(title: string, lang: Lang): string {
  const caption = /^.+-\d{4}-\d{2}-\d{2}--(.+)$/.exec(title)?.[1] ?? title;
  return mediaLabel(caption, lang);
}
