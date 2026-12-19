const PATHS: Record<string, string> = {
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0ZM9.5 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0',
  door: 'M4 21h16M6 21V4h12v17M9 21V7l6-2v16M12 13h.01',
  lamp: 'M3 14h18c-1 5-4 7-9 7s-8-2-9-7ZM12 3c-4 4-4 7 0 9 4-2 4-5 0-9Z',
  shoes: 'm4 8 4 2 3 6 8 1 2 2v2H3v-6l1-7ZM4 17h6',
  clothes: 'm8 3-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4c0 4-8 4-8 0Z',
  food: 'M19 4C8 3 3 8 6 15c7 5 14-1 13-11ZM6 20l9-10M3 3l18 18',
  phone: 'M8 3h8v18H8ZM11 18h2M3 9l2 2-2 2M21 9l-2 2 2 2',
  camera: 'M8 6l2-3h4l2 3h5v14H3V6h5ZM8 13a4 4 0 1 0 8 0 4 4 0 0 0-8 0',
  flowers: 'M12 11c-8-9 7-9 0 0Zm0 0c9-8 9 7 0 0Zm0 0c8 9-7 9 0 0Zm0 0c-9 8-9-7 0 0ZM12 15v7m0-3 6-2',
  book: 'M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2V4Zm9 2v15',
};
export function VisitIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name] ?? PATHS.lamp} /></svg>;
}
