export function wrapPhotoOffset(offset: number, cycleWidth: number): number {
  return ((offset % cycleWidth) + cycleWidth) % cycleWidth;
}

export function photoGalleryCopies(viewportWidth: number, cycleWidth: number): number {
  return Math.ceil(viewportWidth / cycleWidth) + 2;
}

export function movePhotoOffset(offset: number, step: number, count: number, direction: -1 | 1): number {
  const cycleWidth = step * count;
  const position = wrapPhotoOffset(offset, cycleWidth);
  const index = direction === 1 ? Math.floor((position + 0.5) / step) + 1 : Math.ceil((position - 0.5) / step) - 1;
  return wrapPhotoOffset(index * step, cycleWidth);
}
