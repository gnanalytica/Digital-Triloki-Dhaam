import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { translateBlog } from '../src/lib/blog-translations.ts';

const source = (slug) => readFileSync(new URL(`../src/data/lesson-blogs/${slug}.html`, import.meta.url), 'utf8');

for (const lang of ['nl', 'hi']) {
  test(`translates Geeta prose into ${lang} while preserving multilingual tables and verses`, () => {
    const original = source('geeta');
    const translated = translateBlog(original, 'geeta', lang);
    assert.ok(!translated.includes('Geeta Jayanti reminds us that wisdom becomes meaningful'));
    assert.ok(!translated.includes('Geeta Jayanti commemorates the sacred teaching'));
    assert.ok(!translated.includes('The 13 December program at Mandir Triloki Dhaam'));
    assert.ok(translated.includes(lang === 'nl' ? 'wijsheid betekenis krijgt' : 'ज्ञान को जीवन में उतारने'));
    assert.ok(translated.includes(lang === 'nl' ? 'Het programma van 13 december' : '13 दिसंबर के कार्यक्रम'));
    assert.deepEqual(translated.match(/<table\b[\s\S]*?<\/table>/gi), original.match(/<table\b[\s\S]*?<\/table>/gi));
    assert.ok(translated.includes('कर्मण्येवाधिकारस्ते मा फलेषु कदाचन'));
    assert.ok(translated.includes('अर्जुन कहते हैं: मैं अपने कर्तव्य को लेकर उलझन में हूँ'));
  });

  test(`translates Diwali prose, image descriptions and captions into ${lang}`, () => {
    const translated = translateBlog(source('diwali'), 'diwali', lang);
    assert.ok(!translated.includes('Performing the Diwali pooja brings peace'));
    assert.ok(!translated.includes('Children showcasing Diwali artwork'));
    assert.ok(translated.includes(lang === 'nl' ? 'De Diwali-puja brengt vrede' : 'दीवाली पूजा से घर में शांति'));
    assert.ok(translated.includes(lang === 'nl' ? 'Kinderen tonen hun Diwali-kunstwerken' : 'दीवाली की कलाकृतियाँ दिखाते बच्चे'));
    assert.ok(translated.includes('ॐ श्रीं महालक्ष्म्यै नमः'));
  });
}

test('English remains unchanged and stale translation entries fail explicitly', () => {
  const original = source('geeta');
  assert.equal(translateBlog(original, 'geeta', 'en'), original);
  assert.throws(() => translateBlog(original.replace('About Geeta Jayanti', 'Edited heading'), 'geeta', 'nl'), /Missing geeta blog translation source/);
});
