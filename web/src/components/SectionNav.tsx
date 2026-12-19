'use client';
import { useEffect, useState } from 'react';

/** A compact, scrollable chapter bar shared by long pages. */
export function SectionNav({ label, items }: { label: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const signature = items.map(item => item.id).join('|');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const header = document.querySelector('header.top')?.getBoundingClientRect().bottom ?? 80;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= header + 140) current = item.id;
      }
      setActive(current);
    };
    const scroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update(); window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('resize', scroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', scroll); };
  // The IDs define the measured sections; translated labels need no new observers.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);
  return <nav className="section-menu" aria-label={label}><div className="wrap section-menu-track">{items.map(item => <a key={item.id} translate={item.id === 'sangam' ? 'no' : undefined} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} onClick={() => setActive(item.id)}>{item.label}</a>)}</div></nav>;
}
