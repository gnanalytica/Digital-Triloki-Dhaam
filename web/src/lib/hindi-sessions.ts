import type { Tr } from './types';
import type { WebsiteFile } from './website-files';

const SAMPLE_CURRICULUM_HASH = 'fd14f51471fa77256fcd1efbe1997201f7208d8a568b9aab49670c8f19b5d7cc';

export function hindiCurriculumHref(date: string): string {
  return `/website/hindi-curriculum/Hindi_Lesson_${date}.pdf`;
}

export function hindiCurriculumFor(date: string, files: WebsiteFile[]): WebsiteFile | undefined {
  return files.find((file) => file.href === hindiCurriculumHref(date));
}

export function isSampleCurriculum(file: WebsiteFile): boolean {
  return file.contentHash === SAMPLE_CURRICULUM_HASH;
}

export const HINDI_SESSIONS_2027: { date: string; topic: Tr }[] = [
  { date: '2027-01-10', topic: { nl: 'Begroetingen en klinkers अ–अः', en: 'Greetings and vowels अ–अः', hi: 'अभिवादन और स्वर अ–अः' } },
  { date: '2027-02-14', topic: { nl: 'Medeklinkers क–ङ en च–ञ', en: 'Consonants क–ङ and च–ञ', hi: 'व्यंजन क–ङ और च–ञ' } },
  { date: '2027-03-14', topic: { nl: 'Medeklinkers ट–ण en त–न', en: 'Consonants ट–ण and त–न', hi: 'व्यंजन ट–ण और त–न' } },
  { date: '2027-04-18', topic: { nl: 'Herhaling van begroetingen, klinkers en medeklinkers', en: 'Review greetings, vowels and consonants', hi: 'अभिवादन, स्वर और व्यंजनों की पुनरावृत्ति' } },
  { date: '2027-05-23', topic: { nl: 'Medeklinkers प–म en य–ह', en: 'Consonants प–म and य–ह', hi: 'व्यंजन प–म और य–ह' } },
  { date: '2027-06-27', topic: { nl: 'Klinkertekens ा, ि, ी, ु en ू', en: 'Vowel signs ा, ि, ी, ु and ू', hi: 'मात्राएँ ा, ि, ी, ु और ू' } },
  { date: '2027-07-18', topic: { nl: 'Meer klinkertekens: े, ै, ो, ौ en ं', en: 'More vowel signs: े, ै, ो, ौ and ं', hi: 'अन्य मात्राएँ: े, ै, ो, ौ और ं' } },
  { date: '2027-09-19', topic: { nl: 'Herhaling van het alfabet en de klinkertekens', en: 'Review the alphabet and vowel signs', hi: 'वर्णमाला और मात्राओं की पुनरावृत्ति' } },
  { date: '2027-10-17', topic: { nl: 'Getallen १–२०, kleuren en familie', en: 'Numbers १–२०, colours and family', hi: 'संख्या १–२०, रंग और परिवार' } },
  { date: '2027-11-21', topic: { nl: 'Korte zinnen lezen, schrijven en spreken', en: 'Reading, writing and speaking short sentences', hi: 'छोटे वाक्य पढ़ना, लिखना और बोलना' } },
  { date: '2027-12-19', topic: { nl: 'Herhaling en presentatie', en: 'Review and presentation', hi: 'पुनरावृत्ति और प्रस्तुति' } },
];
