import type { Tr } from './types';

type SanatanProgramme = { id: string; name: Tr & { en: string }; age: Tr; description: Tr; topics: Tr[] };

export const SANATAN_PROGRAMMES: SanatanProgramme[] = [
  {
    id: 'hindu-youth-connect',
    name: { nl: 'Hindu Youth Connect', en: 'Hindu Youth Connect', hi: 'हिंदू युवा कनेक्ट' },
    age: { nl: '13–18 jaar', en: 'Ages 13–18', hi: '13–18 वर्ष' },
    description: { nl: 'Voor jongeren die meer willen leren over hun hindoeachtergrond en identiteit.', en: 'For young people who want to learn more about their Hindu background and identity.', hi: 'उन युवाओं के लिए जो अपनी हिंदू पृष्ठभूमि और पहचान के बारे में अधिक जानना चाहते हैं।' },
    topics: [
      { nl: 'Verhalen uit de Ramayana en Mahabharata', en: 'Stories from the Ramayana and Mahabharata', hi: 'रामायण और महाभारत की कथाएँ' },
      { nl: 'Mantra’s, shloka’s en tradities leren kennen', en: 'Discovering mantras, shlokas and traditions', hi: 'मंत्रों, श्लोकों और परंपराओं से परिचय' },
      { nl: 'Identiteit, normen en waarden', en: 'Identity, norms and values', hi: 'पहचान, मान्यताएँ और मूल्य' },
      { nl: 'Omgaan met uitdagingen op school en in het dagelijks leven', en: 'Challenges at school and in everyday life', hi: 'विद्यालय और दैनिक जीवन की चुनौतियाँ' },
      { nl: 'Interactieve gesprekken, opdrachten en activiteiten', en: 'Interactive conversations, assignments and activities', hi: 'संवाद, अभ्यास और गतिविधियाँ' },
    ],
  },
  {
    id: 'young-adults-sanatan-connect',
    name: { nl: 'Young Adults – Sanatan Connect', en: 'Young Adults – Sanatan Connect', hi: 'युवा वयस्क – सनातन कनेक्ट' },
    age: { nl: '19–25 jaar', en: 'Ages 19–25', hi: '19–25 वर्ष' },
    description: { nl: 'Voor jongvolwassenen die hun band met Sanatan Dharma willen verdiepen.', en: 'For young adults who want to deepen their connection with Sanatan Dharma.', hi: 'उन युवा वयस्कों के लिए जो सनातन धर्म से अपना संबंध गहरा करना चाहते हैं।' },
    topics: [
      { nl: 'De Bhagavad Gita en andere geschriften', en: 'The Bhagavad Gita and other scriptures', hi: 'भगवद्गीता और अन्य ग्रंथ' },
      { nl: 'Dharma, karma en levenskeuzes', en: 'Dharma, karma and life choices', hi: 'धर्म, कर्म और जीवन के निर्णय' },
      { nl: 'Relaties, werk, verantwoordelijkheid en persoonlijke ontwikkeling', en: 'Relationships, work, responsibility and personal development', hi: 'संबंध, काम, जिम्मेदारी और व्यक्तिगत विकास' },
      { nl: 'Gesprekken over actuele maatschappelijke onderwerpen', en: 'Discussions on current social issues', hi: 'वर्तमान सामाजिक विषयों पर चर्चा' },
      { nl: 'Meditatie, zelfontwikkeling en seva (vrijwilligerswerk)', en: 'Meditation, self-development and seva (volunteer work)', hi: 'ध्यान, आत्मविकास और सेवा (स्वयंसेवा)' },
    ],
  },
  {
    id: 'sanatan-dharma-adults',
    name: { nl: 'Sanatan Dharma – verdieping voor volwassenen', en: 'Sanatan Dharma – In-depth for adults', hi: 'सनातन धर्म – वयस्कों के लिए गहन अध्ययन' },
    age: { nl: '25 jaar en ouder', en: 'Ages 25+', hi: '25 वर्ष और अधिक' },
    description: { nl: 'Voor iedereen die meer wil leren over Sanatan Dharma, ongeacht voorkennis.', en: 'For anyone who wants to learn more about Sanatan Dharma, regardless of prior knowledge.', hi: 'सनातन धर्म के बारे में अधिक जानने के इच्छुक सभी लोगों के लिए, चाहे उनका पूर्व ज्ञान कुछ भी हो।' },
    topics: [
      { nl: 'De grondbeginselen en filosofie van Sanatan Dharma', en: 'The principles and philosophy of Sanatan Dharma', hi: 'सनातन धर्म के मूल सिद्धांत और दर्शन' },
      { nl: 'Verdieping in de Bhagavad Gita, Ramayana en andere geschriften', en: 'Exploring the Bhagavad Gita, Ramayana and other scriptures', hi: 'भगवद्गीता, रामायण और अन्य ग्रंथों का गहन अध्ययन' },
      { nl: 'De betekenis van mantra’s, puja’s en hindoeïstische tradities', en: 'The meaning of mantras, pujas and Hindu traditions', hi: 'मंत्रों, पूजाओं और हिंदू परंपराओं का अर्थ' },
      { nl: 'Dharma en spiritualiteit in het dagelijks leven', en: 'Applying Dharma and spirituality in everyday life', hi: 'दैनिक जीवन में धर्म और आध्यात्मिकता का अनुप्रयोग' },
      { nl: 'Ruimte voor vragen, dialoog en samen leren', en: 'Space for questions, dialogue and learning together', hi: 'प्रश्नों, संवाद और साथ सीखने के लिए स्थान' },
    ],
  },
];
