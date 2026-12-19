export function galleryScrollTarget(position: number, maximum: number, step: number, direction: -1 | 1): number {
  if (maximum <= 0) return 0;
  if (direction === 1) {
    return position >= maximum - 1 ? 0 : Math.min((Math.floor((position + 1) / step) + 1) * step, maximum);
  }
  return position <= 1 ? maximum : Math.max((Math.ceil((position - 1) / step) - 1) * step, 0);
}
