/* Geometry for drawing on top of a COBE globe. It matches COBE's own projection, so points
   line up with the land. Vectors are [x, y, z] on a sphere of radius 1. */
const RAD = Math.PI / 180;

export function toVector([lat, lng]) {
  const a = lat * RAD;
  const b = lng * RAD;
  return [Math.cos(a) * Math.cos(b), Math.sin(a), -Math.cos(a) * Math.sin(b)];
}

/** Turn of the globe, in radians, that brings the given longitude to the centre. */
export const facing = (lng) => -Math.PI / 2 - lng * RAD;

/** Angle between two points, in radians. */
export const separation = (a, b) =>
  Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));

/** Point at s (0 to 1) along the shortest path from a to b, rising to `lift` halfway. */
export function pointOnArc(a, b, s, lift) {
  const angle = separation(a, b);
  const from = Math.sin((1 - s) * angle) / Math.sin(angle);
  const to = Math.sin(s * angle) / Math.sin(angle);
  return {
    vector: a.map((value, i) => value * from + b[i] * to),
    height: lift * Math.sin(Math.PI * s),
  };
}

/** Screen position in globe radii from the centre (y up). `depth` is 1 facing the viewer.
    `flat` runs from 0 (globe) to 1 (unrolled into a flat map), following COBE's `flatten`. */
export function project([x, y, z], turn, tilt, lift = 0, flat = 0) {
  const c = Math.max(1 - flat, 0.01);
  const bend = 1 / c; // radius of the surface as it unrolls
  const ct = Math.cos(tilt * c);
  const st = Math.sin(tilt * c);
  const rx = Math.cos(turn) * x + Math.sin(turn) * z;
  const rz = Math.cos(turn) * z - Math.sin(turn) * x;
  const lat = c * Math.asin(Math.min(1, Math.max(-1, y)));
  const lng = c * Math.atan2(rx, rz);
  const reach = bend + lift;
  const px = Math.cos(lat) * Math.sin(lng) * reach;
  const up = Math.sin(lat) * reach;
  const out = Math.cos(lat) * Math.cos(lng) * reach;
  const depth = (st * up + ct * out) / reach;
  const py = ct * up - st * (out + 1 - bend);
  const visible = depth >= 0 || Math.hypot(px, py - st * (bend - 1)) >= bend;
  return { x: px, y: py, depth, visible };
}

/** How much COBE shrinks its drawing while it unrolls, for a canvas of the given shape. */
export function unrollZoom(aspect, flat) {
  const c = Math.max(1 - flat, 0.01);
  const wide = Math.sin(Math.min(c * Math.PI, Math.PI / 2)) / c;
  const tall = Math.sin((c * Math.PI) / 2) / c;
  return Math.min(aspect / wide, 1 / tall) / Math.min(aspect, 1);
}
