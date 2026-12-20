/** Original, synthesised bell tones: no recording, licence or network request. */
export function createLaunchBells() {
  if (typeof AudioContext === 'undefined') return null;
  const context = new AudioContext();
  const output = context.createGain();
  output.gain.value = 0.13;
  output.connect(context.destination);
  let rung = false;

  return {
    enable() { void context.resume().catch(() => {}); },
    ring() {
      // Waiting visitors may not have interacted. Honour browser autoplay rules.
      if (rung || context.state !== 'running') return;
      rung = true;
      for (const [strike, strength] of [[0, 1], [1.35, 0.75], [2.7, 0.5]]) {
        const start = context.currentTime + strike;
        for (const [ratio, level] of [[1, 0.7], [2.01, 0.32], [2.76, 0.2], [4.07, 0.12], [5.43, 0.07]]) {
          const oscillator = context.createOscillator();
          const envelope = context.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.value = 440 * ratio;
          envelope.gain.setValueAtTime(0, start);
          envelope.gain.linearRampToValueAtTime(level * strength, start + 0.012);
          envelope.gain.exponentialRampToValueAtTime(0.0001, start + 2.3);
          oscillator.connect(envelope); envelope.connect(output);
          oscillator.start(start); oscillator.stop(start + 2.4);
          oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
        }
      }
    },
    close() { output.disconnect(); void context.close().catch(() => {}); },
  };
}
