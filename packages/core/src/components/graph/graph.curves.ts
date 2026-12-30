type Point = { x: number; y: number }
type Curve = [Point, Point, Point, Point]
type Box = { left: number; top: number; right: number; bottom: number }

export function graphCubic(start: Point, end: Point, channel = (start.x + end.x) / 2): Curve {
  return [start, { x: channel, y: start.y }, { x: channel, y: end.y }, end];
}

export function graphTransition(start: Point, end: Point): [Curve, Curve] {
  const center = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
  const first = { x: (start.x + center.x) / 2, y: start.y };
  const second = { x: (center.x + end.x) / 2, y: end.y };
  // Two cubics meet at a common tangent and reach zero curvature at both
  // horizontal ends, so the transition into a straight cable is continuous.
  return [[start, first, first, center], [center, second, second, end]];
}

export function graphCurveClear(curve: Curve, obstacles: readonly Box[], depth = 0): boolean {
  const left = Math.min(...curve.map(point => point.x));
  const right = Math.max(...curve.map(point => point.x));
  const top = Math.min(...curve.map(point => point.y));
  const bottom = Math.max(...curve.map(point => point.y));
  // Port centres lie on card borders. DOM transforms can introduce fractional
  // rounding error at that common edge.
  const epsilon = .25;
  if (obstacles.every(box => right <= box.left + epsilon || left >= box.right - epsilon ||
    bottom <= box.top + epsilon || top >= box.bottom - epsilon)) return true;
  if (depth >= 10) return false;
  // Subdivide the control polygon until its bounding boxes certify that the
  // curve misses every card. A control point alone cannot establish that.
  const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const [a, b, c, d] = curve;
  const ab = midpoint(a, b), bc = midpoint(b, c), cd = midpoint(c, d);
  const abc = midpoint(ab, bc), bcd = midpoint(bc, cd);
  const center = midpoint(abc, bcd);
  return graphCurveClear([a, ab, abc, center], obstacles, depth + 1) &&
    graphCurveClear([center, bcd, cd, d], obstacles, depth + 1);
}
