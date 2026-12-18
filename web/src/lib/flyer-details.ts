import type { Tr } from './types';
import type { WebsiteFile } from './website-files';

type FlyerDetails = {
  contentHash: string;
  title: Tr;
  date: string;
  hours: string;
  location: string;
  programme: { time: string; description: Tr }[];
};

const FLYER_DETAILS: Record<string, FlyerDetails> = {
  '/website/flyers/Geeta%20Jayanti%20Program.jpg': {
    contentHash: '4220df173d64372b9e7ede71955fd9e47028bef8e0bbd745ac978533bfe87505',
    title: { nl: 'Gita Jayanti-viering en lancering van de nieuwe website', en: 'Gita Jayanti celebration and new website launch', hi: 'गीता जयंती उत्सव और नई वेबसाइट का शुभारंभ' },
    date: '2026-12-20',
    hours: '13:00 – 17:45',
    location: 'Mandir Triloki Dhaam, Tongelresestraat 371, 5642 NC Eindhoven',
    programme: [
      { time: '13:00 – 14:30', description: { nl: 'Puja, havan en bhajan-kirtan', en: 'Puja, havan and bhajan-kirtan', hi: 'पूजा, हवन और भजन-कीर्तन' } },
      { time: '14:30 – 15:30', description: { nl: 'Pravachan', en: 'Pravachan', hi: 'प्रवचन' } },
      { time: '15:30 – 16:30', description: { nl: 'Jhula van Krishna ji en Bhagavad Gita', en: 'Jhula of Krishna ji and Bhagavad Gita', hi: 'कृष्ण जी का झूला और भगवद्गीता' } },
      { time: '16:30 – 17:00', description: { nl: 'Inhuldiging van de nieuwe mandirwebsite', en: 'Inauguration of the new mandir website', hi: 'मंदिर की नई वेबसाइट का शुभारंभ' } },
      { time: '17:00 – 17:45', description: { nl: 'Aarti, prasad en bhojan', en: 'Aarti, prasad and bhojan', hi: 'आरती, प्रसाद और भोजन' } },
    ],
  },
};

export function flyerDetails(file: WebsiteFile): FlyerDetails | undefined {
  const details = FLYER_DETAILS[file.href];
  return details && details.contentHash === file.contentHash ? details : undefined;
}
