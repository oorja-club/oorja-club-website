export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function remapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  if (inMax === inMin) return outMin;
  const t = clamp01((value - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * t;
}

export function elementScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const totalTravel = viewportHeight + rectHeight;
  if (totalTravel <= 0) return 0;
  return clamp01((viewportHeight - rectTop) / totalTravel);
}
