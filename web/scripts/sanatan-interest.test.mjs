import assert from 'node:assert/strict';
import { test } from 'node:test';
import { POST } from '../src/app/api/contact/route.ts';

test('programme interest requires an age and reaches the existing Lessons sheet', async () => {
  const oldUrl = process.env.SHEET_WEBHOOK_URL;
  const oldSecret = process.env.SHEET_SECRET;
  const oldFetch = globalThis.fetch;
  let submitted;
  process.env.SHEET_WEBHOOK_URL = 'https://example.invalid/webhook';
  delete process.env.SHEET_SECRET;
  globalThis.fetch = async (url, options) => {
    if (options?.method === 'POST') {
      submitted = JSON.parse(options.body);
      return new Response(null, { status: 302, headers: { location: 'https://example.invalid/result' } });
    }
    return Response.json({ ok: true });
  };
  const post = (kind, fields) => POST(new Request('https://example.invalid/api/contact', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ kind, lang: 'en', fields }),
  }));
  try {
    for (const age of [undefined, '', '0', '-1', '1.5', 'not a number']) {
      assert.equal((await post('sanatan_interest', { lessons: 'Hindu Youth Connect', age })).status, 400);
    }
    assert.equal(submitted, undefined);
    const response = await post('sanatan_interest', { lessons: 'Hindu Youth Connect', age: '16', topics: 'Stories', question: 'When?' });
    assert.equal(response.status, 200);
    assert.equal(submitted.tab, 'Lessons');
    assert.equal(submitted.fields.age, '16');
    assert.equal(submitted.fields.topics, 'Stories');
    assert.equal(submitted.fields.question, 'When?');
    assert.equal((await post('lessons', { lessons: 'Hindi classes' })).status, 200);
  } finally {
    globalThis.fetch = oldFetch;
    if (oldUrl === undefined) delete process.env.SHEET_WEBHOOK_URL;
    else process.env.SHEET_WEBHOOK_URL = oldUrl;
    if (oldSecret === undefined) delete process.env.SHEET_SECRET;
    else process.env.SHEET_SECRET = oldSecret;
  }
});
