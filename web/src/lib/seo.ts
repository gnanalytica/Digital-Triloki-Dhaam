import type { Metadata } from 'next';
import type { Lang, Site } from './types';

export const SEO_PAGES = ['', 'festivals', 'learning', 'community', 'store', 'contact', 'donate', 'privacy'] as const;
export function siteOrigin(env = process.env): string {
  const url = new URL(env.SITE_URL || 'https://trilokidhaam.nl');
  if (!['https:', 'http:'].includes(url.protocol)) throw new Error('SITE_URL must be an HTTP(S) URL');
  return url.origin;
}
/** An indexable flag can never open a Vercel Preview or local development build. */
export function isIndexable(env = process.env): boolean {
  return env.SITE_INDEXABLE === '1' && (env.VERCEL_ENV === 'production' || (!env.VERCEL_ENV && env.NODE_ENV === 'production'));
}
const descriptions: Record<string, Record<Lang, string>> = {
  privacy: { nl: 'Lees hoe Mandir Triloki Dhaam persoonsgegevens, formulieren en externe diensten op deze website behandelt en hoe u contact opneemt over uw rechten.', en: 'Read how Mandir Triloki Dhaam handles personal information, forms and third-party services on this website, and how to contact the temple about your rights.', hi: 'जानें कि Mandir Triloki Dhaam इस वेबसाइट पर व्यक्तिगत जानकारी, फॉर्म और बाहरी सेवाओं को कैसे संभालता है तथा अपने अधिकारों के लिए कैसे संपर्क करें।' },
  '': { nl: 'Mandir Triloki Dhaam: de Sanatan Dharma Mandir van Eindhoven sinds 2002. Ontdek onze zondagdienst, hoogtijdagen en lessen. Iedereen is welkom.', en: 'Mandir Triloki Dhaam: the Sanatan Dharma Mandir of Eindhoven since 2002. Explore Sunday worship, festivals and classes. Everyone is welcome.', hi: '2002 से आइंडहोवन का सनातन धर्म मंदिर, मंदिर त्रिलोकी धाम। रविवार की पूजा, पर्वों और कक्षाओं की जानकारी पाएँ। सभी का स्वागत है।' },
  visit: { nl: 'Plan uw bezoek aan Mandir Triloki Dhaam in Eindhoven. Bekijk de zondagdienst, route, parkeermogelijkheden en tips voor uw eerste bezoek.', en: 'Plan your visit to Mandir Triloki Dhaam in Eindhoven. Find Sunday service times, directions, parking and a welcoming first-visit guide.', hi: 'आइंडहोवन के मंदिर त्रिलोकी धाम की यात्रा की योजना बनाएँ। रविवार की पूजा का समय, मार्ग, पार्किंग और पहली यात्रा की जानकारी पाएँ।' },
  festivals: { nl: 'Bekijk het jaarprogramma van Mandir Triloki Dhaam Eindhoven: hindoeïstische hoogtijdagen, data en programma’s. Voeg een viering toe aan uw agenda.', en: 'Explore the festival calendar at Mandir Triloki Dhaam Eindhoven, with Hindu celebrations, dates and programmes to add to your calendar.', hi: 'मंदिर त्रिलोकी धाम आइंडहोवन का पर्व कैलेंडर देखें। हिंदू उत्सवों की तिथियाँ और कार्यक्रम जानें और अपने कैलेंडर में जोड़ें।' },
  learning: { nl: 'Leer met Mandir Triloki Dhaam: Hindilessen, Hindu Basics, muziek, mantra’s en lesmateriaal voor kinderen en volwassenen in Eindhoven.', en: 'Learn with Mandir Triloki Dhaam: Hindi, Hindu Basics, music, mantras and learning resources for children and adults in Eindhoven.', hi: 'मंदिर त्रिलोकी धाम के साथ सीखें: आइंडहोवन में बच्चों और वयस्कों के लिए हिंदी, हिंदू धर्म की मूल बातें, संगीत, मंत्र और अध्ययन सामग्री।' },
  community: { nl: 'Ontmoet de gemeenschap van Mandir Triloki Dhaam Eindhoven. Doe mee als vrijwilliger, bekijk Sangam, foto’s en video’s en volg de mandir.', en: 'Meet the community at Mandir Triloki Dhaam Eindhoven. Volunteer, explore Sangam, photos and videos, and stay connected with the mandir.', hi: 'मंदिर त्रिलोकी धाम आइंडहोवन के समुदाय से जुड़ें। सेवा में भाग लें, संगम, तस्वीरें और वीडियो देखें और मंदिर के संपर्क में रहें।' },
  store: { nl: 'Vraag naar puja-artikelen en neem contact op over ceremonies en diensten van de pandit bij Mandir Triloki Dhaam Eindhoven.', en: 'Enquire about puja items, ceremonies and pandit services at Mandir Triloki Dhaam Eindhoven. Contact the mandir for availability and details.', hi: 'मंदिर त्रिलोकी धाम आइंडहोवन में पूजा सामग्री, संस्कारों और पंडित जी की सेवाओं के बारे में पूछें। उपलब्धता और जानकारी के लिए संपर्क करें।' },
  contact: { nl: 'Neem contact op met Mandir Triloki Dhaam Eindhoven. Vind ons adres, e-mail en telefoonnummers of stuur uw vraag naar de mandir.', en: 'Contact Mandir Triloki Dhaam Eindhoven. Find the temple address, email and phone numbers, or send your question to the mandir.', hi: 'मंदिर त्रिलोकी धाम आइंडहोवन से संपर्क करें। मंदिर का पता, ईमेल और फोन नंबर पाएँ या अपना प्रश्न भेजें।' },
  donate: { nl: 'Steun Mandir Triloki Dhaam Eindhoven. Bekijk de donatiegegevens en help gebed, lessen en activiteiten voor de gemeenschap mogelijk te maken.', en: 'Support Mandir Triloki Dhaam Eindhoven. Find donation details and help make worship, learning and community activities possible.', hi: 'मंदिर त्रिलोकी धाम आइंडहोवन का सहयोग करें। दान की जानकारी पाएँ और पूजा, शिक्षा तथा सामुदायिक गतिविधियों में योगदान दें।' },
};
export function pageSeo(lang: Lang, slug = '', title?: string): Metadata {
  const path = `/${lang}${slug ? `/${slug}` : ''}`;
  const description = (descriptions[slug] ?? descriptions[''])[lang];
  const pageTitle = title ? `${title} · Mandir Triloki Dhaam` : 'Mandir Triloki Dhaam Eindhoven';
  return {
    ...(title ? { title } : {}), description,
    alternates: { canonical: path, languages: Object.fromEntries(['nl', 'en', 'hi'].map(l => [l, `/${l}${slug ? `/${slug}` : ''}`])) },
    openGraph: { type: 'website', siteName: 'Mandir Triloki Dhaam', title: pageTitle, description, url: path, locale: { nl: 'nl_NL', en: 'en_GB', hi: 'hi_IN' }[lang], images: [{ url: '/assets/altar.jpg', alt: 'Inside Mandir Triloki Dhaam Eindhoven' }] },
    twitter: { card: 'summary_large_image', title: pageTitle, description, images: ['/assets/altar.jpg'] },
  };
}
export function templeSchema(site: Site, lang: Lang) {
  return {
    '@context': 'https://schema.org', '@type': 'HinduTemple', '@id': `${siteOrigin()}/#temple`,
    name: site.temple.name, url: `${siteOrigin()}/${lang}`, image: `${siteOrigin()}/assets/altar.jpg`,
    description: descriptions[''][lang], telephone: site.temple.tel, email: site.temple.email,
    address: { '@type': 'PostalAddress', streetAddress: site.temple.street, postalCode: site.temple.postal.split(' ').slice(0, 2).join(' '), addressLocality: 'Eindhoven', addressCountry: 'NL' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/Sunday', opens: site.service.start, closes: site.service.end }],
    sameAs: [site.temple.youtube, site.temple.instagram, site.temple.tiktok].filter(Boolean),
  };
}
