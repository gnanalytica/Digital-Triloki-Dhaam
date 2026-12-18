import strings from '@/data/strings.json';
import type { Festival, Lang, Tr } from './types';

// Copy that only exists on the real site (the mockups had no working forms).
const EXTRA: Record<string, Tr> = {
  brand_slogan: { nl: 'De Sanatan Dharma mandir van Eindhoven sinds 2002', en: 'The Sanatan Dharma Mandir of Eindhoven since 2002', hi: '2002 से आइंडहोवन का सनातन धर्म मंदिर' },
  nav_main: { nl: 'Hoofdnavigatie', en: 'Main navigation', hi: 'मुख्य नेविगेशन' },
  nav_inside: { nl: 'De mandir', en: 'The mandir', hi: 'मंदिर' },
  nav_puja: { nl: 'Puja-artikelen', en: 'Puja items', hi: 'पूजा सामग्री' },
  nav_faq: { nl: 'Veelgestelde vragen', en: 'FAQ', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
  sangam_title: { nl: 'Samenkomst', en: 'Sangam', hi: 'संगम' },
  sangam_desc: { nl: 'Bekijk verhalen van toegewijden in onze YouTube-afspeellijst.', en: 'Watch devotees’ stories in our YouTube playlist.', hi: 'हमारी YouTube प्लेलिस्ट में भक्तों की कहानियाँ देखें।' },
  sangam_story_h: { nl: 'Ervaringen van toegewijden', en: 'Devotees’ experiences', hi: 'भक्तों के अनुभव' },
  sangam_story_p: { nl: 'Iedere ervaring vertelt iets unieks over geloof, verbondenheid en de betekenis van de mandir. Luister naar persoonlijke verhalen en deel, als u dat wilt, ook uw eigen verhaal met onze gemeenschap.', en: 'Every experience offers a personal perspective on faith, belonging and what the mandir means to our community. Listen to the stories and, if you wish, share your own.', hi: 'हर अनुभव आस्था, अपनापन और हमारे समुदाय के लिए मंदिर के महत्व पर एक व्यक्तिगत दृष्टि देता है। इन कहानियों को सुनें और चाहें तो अपना अनुभव भी साझा करें।' },
  sangam_playlist: { nl: 'Sangam-afspeellijst op YouTube', en: 'Sangam playlist on YouTube', hi: 'YouTube पर संगम प्लेलिस्ट' },
  video_previous: { nl: 'Vorige video', en: 'Previous video', hi: 'पिछला वीडियो' },
  video_next: { nl: 'Volgende video', en: 'Next video', hi: 'अगला वीडियो' },
  video_play: { nl: 'Video afspelen', en: 'Play video', hi: 'वीडियो चलाएँ' },
  video_pause: { nl: 'Video pauzeren', en: 'Pause video', hi: 'वीडियो रोकें' },
  sangam_error: { nl: 'De afspeellijst kon niet worden geladen. Open deze op YouTube.', en: 'The playlist could not be loaded. Open it on YouTube.', hi: 'प्लेलिस्ट लोड नहीं हुई। इसे YouTube पर खोलें।' },
  photos_gallery: { nl: 'Fotogalerij', en: 'Photos Gallery', hi: 'फोटो गैलरी' },
  photo_previous: { nl: 'Vorige foto', en: 'Previous photo', hi: 'पिछली फोटो' },
  photo_next: { nl: 'Volgende foto', en: 'Next photo', hi: 'अगली फोटो' },
  photo_pause: { nl: 'Pauzeer diavoorstelling', en: 'Pause slideshow', hi: 'स्लाइड शो रोकें' },
  photo_play: { nl: 'Start diavoorstelling', en: 'Play slideshow', hi: 'स्लाइड शो चलाएँ' },
  event_flyers: { nl: 'Flyers voor activiteiten', en: 'Event flyers', hi: 'कार्यक्रम के फ्लायर' },
  hindi_materials: { nl: 'Materiaal voor Hindiles', en: 'Hindi lesson materials', hi: 'हिंदी पाठ सामग्री' },
  hindu_materials: { nl: 'Hindu Basics-lesmateriaal', en: 'Hindu Basics materials', hi: 'हिंदू धर्म की मूल जानकारी' },
  hindi_curriculum: { nl: 'Leerplan Hindiles', en: 'Hindi lesson curriculum', hi: 'हिंदी पाठ्यक्रम' },
  hindi_books: { nl: 'Hindi Basics-boeken', en: 'Hindi Basics books', hi: 'हिंदी की शुरुआती पुस्तकें' },
  hindu_books: { nl: 'Boeken over hindoeïsme', en: 'Hindu Dharma books', hi: 'हिंदू धर्म की पुस्तकें' },
  knowledge_corner: { nl: 'Kennishoek', en: 'Knowledge Corner', hi: 'ज्ञान कोना' },
  resource_open: { nl: 'Open het bestand', en: 'Open resource', hi: 'सामग्री खोलें' },
  volunteers_h: { nl: 'Onze vrijwilligers', en: 'Our volunteers', hi: 'हमारे स्वयंसेवक' },
  volunteers_empty: { nl: 'Vrijwilligersprofielen verschijnen hier zodra ze met toestemming zijn gedeeld.', en: 'Volunteer profiles will appear here when shared with permission.', hi: 'सहमति से साझा किए जाने पर स्वयंसेवकों का परिचय यहाँ दिखाई देगा।' },
  puja_available: { nl: 'Beschikbaar', en: 'Available', hi: 'उपलब्ध' },
  puja_unavailable: { nl: 'Niet beschikbaar', en: 'Unavailable', hi: 'उपलब्ध नहीं' },
  puja_check: { nl: 'Vraag de mandir naar de actuele prijs en beschikbaarheid.', en: 'Please check current price and availability with the mandir.', hi: 'वर्तमान मूल्य और उपलब्धता के लिए मंदिर से संपर्क करें।' },
  puja_empty: { nl: 'Er zijn nog geen artikelen gepubliceerd. Neem contact op met de mandir voor het actuele aanbod.', en: 'No items have been published yet. Please contact the mandir for the current selection.', hi: 'अभी कोई सामग्री प्रकाशित नहीं हुई है। उपलब्ध सामग्री के लिए मंदिर से संपर्क करें।' },
  donation_qr: { nl: 'QR-code voor donaties', en: 'Donation QR code', hi: 'दान के लिए क्यूआर कोड' },
  form_sending: { nl: 'Bezig met versturen…', en: 'Sending…', hi: 'भेजा जा रहा है…' },
  form_ok: { nl: 'Verstuurd. De mandir neemt contact met u op.', en: 'Sent. The mandir will be in touch.', hi: 'भेज दिया गया। मंदिर आपसे संपर्क करेगा।' },
  form_fail: { nl: 'Versturen is niet gelukt. Probeer het opnieuw, of bel of mail de mandir.', en: 'Sending failed. Please try again, or phone or e-mail the mandir.', hi: 'भेजा नहीं जा सका। कृपया फिर प्रयास करें, या मंदिर को फ़ोन या ईमेल करें।' },
  form_off: { nl: 'Dit formulier is nog niet aangesloten. Bel of mail de mandir:', en: 'This form is not connected yet. Please phone or e-mail the mandir:', hi: 'यह फ़ॉर्म अभी जुड़ा नहीं है। कृपया मंदिर को फ़ोन या ईमेल करें:' },
  seva_note: { nl: 'Uw keuze wordt voorlopig alleen op dit apparaat bewaard.', en: 'For now your choice is kept on this device only.', hi: 'फ़िलहाल आपका चयन केवल इसी डिवाइस पर रहता है।' },
  // Short enough for three columns of buttons on a phone.
  seva_join: { nl: 'Ik help', en: 'I will help', hi: 'सेवा करूँ' },
  seva_mine: { nl: 'U helpt', en: 'Helping', hi: 'आप जुड़े हैं' },
  nav_home: { nl: 'Home', en: 'Home', hi: 'मुखपृष्ठ' },
  hero_alt: { nl: 'Het altaar van Mandir Triloki Dhaam', en: 'The altar at Mandir Triloki Dhaam', hi: 'मंदिर त्रिलोकी धाम की वेदी' },
  no_service: { nl: 'Geen zondagdienst op {dates}: in die weken is er het avondprogramma.', en: 'No Sunday service on {dates}: the evening programme takes its place.', hi: '{dates} को रविवार सेवा नहीं होगी: उन सप्ताहों में संध्या कार्यक्रम है।' },
  nav_connect: { nl: 'Volg ons', en: 'Follow', hi: 'जुड़ें' },
  f_phone: { nl: 'Telefoonnummer', en: 'Phone number', hi: 'फ़ोन नंबर' },
  f_email_opt: { nl: 'E-mail (niet verplicht)', en: 'E-mail (optional)', hi: 'ईमेल (वैकल्पिक)' },
  join_seva_p: { nl: 'Bij de zondagdienst, op hoogtijdagen, met muziek of achter de schermen. Laat uw gegevens achter, dan bellen wij u.', en: 'At the Sunday service, on festival days, with music or behind the scenes. Leave your details and we will call you.', hi: 'रविवार सेवा में, पर्वों पर, संगीत में या पर्दे के पीछे। अपना विवरण दें, हम आपको फ़ोन करेंगे।' },
  reg_h: { nl: 'Meld u aan voor deze dag', en: 'Register for this day', hi: 'इस दिन के लिए पंजीकरण करें' },
  reg_p: { nl: 'Eén aanmelding per gezin is genoeg. Een telefoonnummer volstaat.', en: 'One registration per family is enough. A phone number is all we need.', hi: 'प्रति परिवार एक पंजीकरण काफ़ी है। केवल फ़ोन नंबर पर्याप्त है।' },
  reg_people: { nl: 'Met hoeveel personen komt u? (uzelf meegeteld)', en: 'How many people are coming? (including you)', hi: 'कितने लोग आएँगे? (आप सहित)' },
  reg_btn: { nl: 'Aanmelden', en: 'Register', hi: 'पंजीकरण करें' },
  join_reg_btn: { nl: 'Meld u aan als vrijwilliger', en: 'Register as a volunteer', hi: 'सेवक के रूप में पंजीकरण करें' },
  voices_h: { nl: 'Stemmen van bhakta’s', en: 'Voices of bhaktas', hi: 'भक्तों की आवाज़ें' },
  voices_p: { nl: 'Wat betekent de mandir voor u? Bijvoorbeeld: nieuw in Eindhoven, ver van familie, en hier toch een gevoel van thuis vinden. Verhalen verschijnen hier zodra ze gedeeld zijn, met toestemming van de verteller.', en: 'What does the mandir mean to you? For example: new in Eindhoven, far from family, and still finding a feeling of home here. Stories will appear here once they have been shared, with the teller’s consent.', hi: 'मंदिर आपके लिए क्या मायने रखता है? जैसे: आइंडहोवन में नए, परिवार से दूर, और फिर भी यहाँ घर जैसा एहसास पाना। कहानियाँ साझा होने पर, सुनाने वाले की सहमति से, यहाँ दिखेंगी।' },
  voices_empty: { nl: 'Ruimte voor een verhaal', en: 'Room for a story', hi: 'एक कहानी के लिए जगह' },
  voices_cta: { nl: 'Deel uw verhaal', en: 'Share your story', hi: 'अपनी कहानी साझा करें' },
  prac_park_p: { nl: 'Gratis parkeren in de straat. Is daar geen plek, dan is er een grote parkeerplaats naast het spoor.', en: 'Parking in the street is free. If it is full, there is a large car park next to the railway line.', hi: 'सड़क पर पार्किंग निःशुल्क है। जगह न हो तो रेल लाइन के पास एक बड़ा पार्किंग स्थल है।' },
  park_map: { nl: 'Parkeerplaats in Google Maps', en: 'Parking in Google Maps', hi: 'Google Maps में पार्किंग' },
  park_image: { nl: 'Kaart van de parkeerplaats naast het spoor en de mandir', en: 'Map of the car park beside the railway and the mandir', hi: 'रेलवे के पास पार्किंग और मंदिर का नक्शा' },
  park_video: { nl: 'Video: route naar de parkeerplaats', en: 'Video: route to the car park', hi: 'वीडियो: पार्किंग का रास्ता' },
  route_video: { nl: 'Video: route naar de mandir', en: 'Video: route to the mandir', hi: 'वीडियो: मंदिर का रास्ता' },
  map_title: { nl: 'Kaart van Mandir Triloki Dhaam', en: 'Map of Mandir Triloki Dhaam', hi: 'मंदिर त्रिलोकी धाम का नक्शा' },
  schedule_list: { nl: 'Volledig jaarprogramma', en: 'Full annual programme', hi: 'पूरा वार्षिक कार्यक्रम' },
  panchang_h: { nl: 'Dagelijkse panchang', en: 'Daily panchang', hi: 'दैनिक पंचांग' },
  panchang_p: { nl: 'Bekijk de dagelijkse panchang op Drik Panchang. Kies Eindhoven en controleer de datum voor lokale tijden.', en: 'View the daily panchang on Drik Panchang. Select Eindhoven and check the date for local timings.', hi: 'Drik Panchang पर दैनिक पंचांग देखें। स्थानीय समय के लिए आइंडहोवन चुनें और तारीख जाँचें।' },
  panchang_link: { nl: 'Open Drik Panchang', en: 'Open Drik Panchang', hi: 'Drik Panchang खोलें' },
  prac_ov_p: { nl: 'Plan uw reis op 9292.nl naar', en: 'Plan your journey on 9292.nl to', hi: '9292.nl पर अपनी यात्रा की योजना बनाएँ:' },
  les_next: { nl: 'Volgende keer', en: 'Next session', hi: 'अगला सत्र' },
  les_theme: { nl: 'thema', en: 'theme', hi: 'विषय' },
  blog_label: { nl: 'Studentenhoek', en: 'Student corner', hi: 'विद्यार्थी कोना' },
  blog_heading: { nl: 'Verhalen uit de Hindiles', en: 'Stories from Hindi class', hi: 'हिंदी कक्षा की कहानियाँ' },
  blog_intro: { nl: 'Elke eerste zondag van de maand komen we samen voor Hindiles in Mandir Triloki Dhaam. Lees mee en oefen thuis verder.', en: 'On the first Sunday of each month, we meet for Hindi lessons at Mandir Triloki Dhaam. Read our stories and keep learning at home.', hi: 'हर महीने के पहले रविवार को हम मंदिर त्रिलोकी धाम में हिंदी सीखने के लिए मिलते हैं। हमारी कहानियाँ पढ़ें और घर पर अभ्यास करें।' },
  blog_read: { nl: 'Lees het verhaal', en: 'Read the story', hi: 'कहानी पढ़ें' },
  blog_back: { nl: 'Terug naar de studentenhoek', en: 'Back to student corner', hi: 'विद्यार्थी कोने में वापस जाएँ' },
  blog_language: { nl: 'Dit verhaal is voornamelijk in het Engels.', en: 'This story is primarily in English.', hi: 'यह कहानी मुख्य रूप से अंग्रेज़ी में है।' },
  wa_also: { nl: 'of', en: 'or', hi: 'या' },
  con_h: { nl: 'Blijf verbonden met de mandir', en: 'Stay connected with the mandir', hi: 'मंदिर से जुड़े रहें' },
  con_p: { nl: 'Kies hoe u de mandir wilt volgen of bereiken.', en: 'Choose how you would like to follow or reach the mandir.', hi: 'चुनें कि आप मंदिर से कैसे जुड़ना या संपर्क करना चाहते हैं।' },
  screen_scan: { nl: 'Scan met uw telefoon', en: 'Scan with your phone', hi: 'अपने फ़ोन से स्कैन करें' },
  screen_site: { nl: 'De website', en: 'The website', hi: 'वेबसाइट' },
  screen_give: { nl: 'Doneren', en: 'Donate', hi: 'दान' },
  con_more: { nl: 'Alle kanalen', en: 'All channels', hi: 'सभी चैनल' },
  con_wa: { nl: 'WhatsApp of bellen', en: 'WhatsApp or call', hi: 'WhatsApp या फ़ोन' },
  con_group: { nl: 'WhatsApp-groep', en: 'WhatsApp group', hi: 'WhatsApp समूह' },
  con_group_btn: { nl: 'Word lid van de WhatsApp-groep', en: 'Join the WhatsApp group', hi: 'WhatsApp समूह से जुड़ें' },
  con_group_p: { nl: 'Groep van de mandir', en: 'The mandir’s group', hi: 'मंदिर का समूह' },
  // The group is the mandir's own; what is posted there is up to its members, so nothing is promised about it.
  ft_wa_p: { nl: 'Word lid van de WhatsApp-groep van de mandir en hoor over hoogtijdagen en wijzigingen in de diensten.', en: 'Join the mandir’s WhatsApp group to hear about festivals and changes to the services.', hi: 'मंदिर के WhatsApp समूह से जुड़ें और पर्वों तथा सेवाओं में बदलाव की जानकारी पाएँ।' },
  cta_yt: { nl: 'Abonneer op YouTube', en: 'Subscribe on YouTube', hi: 'YouTube पर सब्सक्राइब करें' },
  cta_ig: { nl: 'Volg op Instagram', en: 'Follow on Instagram', hi: 'Instagram पर फ़ॉलो करें' },
  built_by: { nl: 'Website gebouwd door', en: 'Website built by', hi: 'वेबसाइट निर्माता:' },
  cta_tt: { nl: 'Volg op TikTok', en: 'Follow on TikTok', hi: 'TikTok पर फ़ॉलो करें' },
  cta_fb: { nl: 'Word lid van de groep', en: 'Join the group', hi: 'समूह से जुड़ें' },
  cta_wa: { nl: 'Stuur een bericht', en: 'Send a message', hi: 'संदेश भेजें' },
  cta_call: { nl: 'Bel', en: 'Call', hi: 'फ़ोन करें' },
  con_soon: { nl: 'Link volgt van de mandir.', en: 'Link to follow from the mandir.', hi: 'लिंक मंदिर से शीघ्र।' },
  don_pick: { nl: 'Kies een bedrag', en: 'Choose an amount', hi: 'राशि चुनें' },
  don_other: { nl: 'Ander bedrag', en: 'Other amount', hi: 'अन्य राशि' },
  don_give: { nl: 'Geef € {amount}', en: 'Give € {amount}', hi: '€ {amount} दान करें' },
  don_how: { nl: 'Maak € {amount} over naar het IBAN hierboven, met omschrijving “Donatie”. Online betalen volgt binnenkort.', en: 'Transfer € {amount} to the IBAN above, with the reference “Donatie”. Paying online will follow soon.', hi: 'ऊपर दिए IBAN पर € {amount} भेजें, विवरण में “Donatie” लिखें। ऑनलाइन भुगतान शीघ्र आएगा।' },
  home_more: { nl: 'Verder op de site', en: 'More on this site', hi: 'साइट पर और' },
  all_festivals: { nl: 'Het hele jaarprogramma', en: 'The whole year', hi: 'पूरा वार्षिक कार्यक्रम' },
};
const S = { ...(strings as Record<string, Tr>), ...EXTRA };

export const LOCALE: Record<Lang, string> = { nl: 'nl-NL', en: 'en-GB', hi: 'hi-IN-u-nu-latn' };
const REL: Record<Lang, string> = { nl: 'nl', en: 'en', hi: 'hi-u-nu-latn' };

/** A date from YYYY-MM-DD, at local midnight. */
export function day(iso: string): Date {
  const p = iso.split('-');
  return new Date(+p[0], +p[1] - 1, +p[2]);
}
export function startOf(d: Date): Date { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
export function daysBetween(a: Date, b: Date): number { return Math.round((+b - +a) / 864e5); }

/** Everything a component needs to speak one language. */
export function tr(lang: Lang) {
  const t = (key: string): string => { const v = S[key]; return v ? v[lang] || v.nl : key; };
  const L = (obj?: Tr | null): string => (obj ? obj[lang] || obj.nl : '');
  const fmt = (d: Date | string, opts: Intl.DateTimeFormatOptions): string =>
    new Intl.DateTimeFormat(LOCALE[lang], opts).format(typeof d === 'string' ? day(d) : d);
  /** "11 – 19 oktober" or "20 oktober". */
  const range = (f: Pick<Festival, 'date' | 'end'>, month: 'long' | 'short' = 'long'): string => {
    if (!f.end) return fmt(f.date, { day: 'numeric', month });
    const a = day(f.date), b = day(f.end);
    return a.getMonth() === b.getMonth()
      ? a.getDate() + ' – ' + fmt(b, { day: 'numeric', month })
      : fmt(a, { day: 'numeric', month }) + ' – ' + fmt(b, { day: 'numeric', month });
  };
  /** "from 18:00", or "18:00 – 21:30" where the mandir has given an end time. */
  const hours = (f: Pick<Festival, 'time' | 'until'>): string => (f.until ? `${f.time} – ${f.until}` : `${t('from')} ${f.time}`);
  const inDays = (n: number): string => new Intl.RelativeTimeFormat(REL[lang], { numeric: 'auto' }).format(n, 'day');
  return { lang, t, L, fmt, range, hours, inDays };
}
export type T = ReturnType<typeof tr>;
