'use client';
import { useEffect } from 'react';

/** Motion lives in CSS view timelines, so streamed React content is never mutated before hydration. */
export function ScrollFlow() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => document.documentElement.classList.toggle('flow', !preference.matches);
    update(); preference.addEventListener('change', update);
    return () => { preference.removeEventListener('change', update); document.documentElement.classList.remove('flow'); };
  }, []);
  return null;
}
