import type { ReactNode } from 'react';

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" /></svg>;
}

export function FrameCarousel({ children, previous, next, onMove, disabled = false, wide = false }: {
  children: ReactNode;
  previous: string;
  next: string;
  onMove?: (direction: -1 | 1) => void;
  disabled?: boolean;
  wide?: boolean;
}) {
  return <div className={`frame-carousel${onMove ? '' : ' frame-carousel-single'}${wide ? ' frame-carousel-wide' : ''}`}>
    {onMove && <button type="button" className="frame-carousel-arrow" aria-label={previous} title={previous} disabled={disabled} onClick={() => onMove(-1)}><ArrowIcon /></button>}
    <div className="frame-carousel-content">{children}</div>
    {onMove && <button type="button" className="frame-carousel-arrow frame-carousel-arrow-next" aria-label={next} title={next} disabled={disabled} onClick={() => onMove(1)}><ArrowIcon /></button>}
  </div>;
}
