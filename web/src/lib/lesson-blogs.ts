import type { Tr } from './types';

export const LESSON_BLOGS: { slug: 'geeta' | 'diwali'; title: Tr; date: Tr; summary: Tr; startTime?: string }[] = [
  {
    slug: 'geeta',
    title: { nl: 'Geeta Jayanti en Hindiles', en: 'Geeta Jayanti and Hindi lessons', hi: 'गीता जयंती और हिंदी पाठ' },
    date: { nl: '13 december 2026', en: '13 December 2026', hi: '13 दिसंबर 2026' },
    startTime: '12:00',
    summary: { nl: 'Oefen het Hindi-alfabet, woorden en liedjes, en ontdek de lessen van de Bhagavad Gita.', en: 'Practise the Hindi alphabet, words and songs, and explore teachings from the Bhagavad Gita.', hi: 'हिंदी वर्णमाला, शब्दों और गीतों का अभ्यास करें और भगवद्गीता की शिक्षाएँ जानें।' },
  },
  {
    slug: 'diwali',
    title: { nl: 'Diwali: licht en leren', en: 'Diwali: light and learning', hi: 'दीवाली: प्रकाश और शिक्षा' },
    date: { nl: '1 november', en: '1 November', hi: '1 नवंबर' },
    summary: { nl: 'Een middag vol Hindiles, Diwali-tradities, mantra’s en creatieve activiteiten.', en: 'An afternoon of Hindi lessons, Diwali traditions, mantras and creative activities.', hi: 'हिंदी पाठ, दीवाली की परंपराओं, मंत्रों और रचनात्मक गतिविधियों से भरी एक दोपहर।' },
  },
];
