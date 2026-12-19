'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { galleryScrollTarget } from './gallery-scroll';

export function useHorizontalCarousel(count: number) {
  const track = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);

  const scroll = useCallback((direction: -1 | 1) => {
    const element = track.current;
    const first = element?.firstElementChild;
    const second = first?.nextElementSibling;
    if (!element || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    if (step <= 0) return;
    const maximum = Math.max(0, element.scrollWidth - element.clientWidth);
    const left = galleryScrollTarget(element.scrollLeft, maximum, step, direction);
    element.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const measure = () => setHasOverflow(element.scrollWidth > element.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, [count]);

  return { track, hasOverflow, scroll };
}
