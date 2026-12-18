export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function dampFactor(speed: number, dtSeconds: number): number {
  return Math.min(1, 1 - Math.exp(-speed * Math.max(0.001, dtSeconds)));
}

export function remapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  ease = false
): number {
  if (inMax === inMin) return outMin;
  const linear = clamp01((value - inMin) / (inMax - inMin));
  const t = ease ? smoothstep(linear) : linear;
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
