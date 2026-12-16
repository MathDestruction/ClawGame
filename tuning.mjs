// The stick pivots around a fixed socket 34 CSS pixels below the ball.
export function stickPose(x, y) {
  const scale = 19 / Math.max(1, Math.hypot(x, y));
  const dx = x * scale,
    dy = y * scale * 0.64;
  return {
    dx,
    dy,
    angle: Math.atan2(dx, 34 - dy),
    length: Math.hypot(dx, 34 - dy) / 34,
  };
}

// Repeated overload breaks the pinch. Ignore single collision impulses.
// Mass is already represented in the reaction force on the joint.
export function gripLimit(friction, offset, width) {
  const alignment = Math.max(0, 1 - (2 * Math.abs(offset)) / width);
  return (87 + 55 * friction) * (0.78 + 0.22 * alignment);
}

// Downshift only after sustained misses. Keep physics independent of resolution.
export class RenderBudget {
  cap = 2;
  samples = 0;
  slow = 0;
  update(delta) {
    if (delta <= 0 || this.cap <= 1.25) return false;
    this.samples++;
    if (delta > 0.023) this.slow++;
    if (this.samples < 90) return false;
    const reduce = this.slow > 18;
    this.samples = this.slow = 0;
    if (reduce) this.cap = Math.max(1.25, this.cap - 0.5);
    return reduce;
  }
}
