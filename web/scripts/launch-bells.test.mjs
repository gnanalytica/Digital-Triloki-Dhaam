import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLaunchBells } from '../src/lib/launch-bells.ts';

test('bells respect autoplay, ring once, stop each tone and release audio on close', () => {
  const original = globalThis.AudioContext;
  let context;
  const tones = [];
  class FakeContext {
    state = 'suspended'; currentTime = 0; destination = {};
    constructor() { context = this; }
    createGain() { return { gain: { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, disconnect() {} }; }
    createOscillator() {
      const tone = { frequency: {}, connect() {}, disconnect() {}, start(at) { this.startsAt = at; }, stop(at) { this.stopsAt = at; } };
      tones.push(tone); return tone;
    }
    resume() { this.state = 'running'; return Promise.resolve(); }
    close() { this.state = 'closed'; return Promise.resolve(); }
  }
  try {
    globalThis.AudioContext = undefined;
    assert.equal(createLaunchBells(), null);
    globalThis.AudioContext = FakeContext;
    const bells = createLaunchBells();
    bells.ring(); assert.equal(tones.length, 0);
    bells.enable(); bells.ring(); assert.equal(tones.length, 15);
    assert.ok(tones.every(tone => tone.stopsAt > tone.startsAt && tone.stopsAt <= 5.1));
    bells.ring(); assert.equal(tones.length, 15);
    bells.close(); assert.equal(context.state, 'closed');
  } finally { globalThis.AudioContext = original; }
});
