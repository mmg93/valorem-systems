/**
 * Geometry for the "Resolution Line" — the signature diagram of the brand.
 *
 * Flow coordinates: u ∈ [0, 1] runs from complexity to value; v ∈ [0, 1] runs across.
 * Five equal zones: business, analysis, architecture, engineering, value.
 * The same geometry is mapped to a horizontal (desktop) or vertical (mobile) viewBox.
 * Output is deterministic (seeded) so builds are reproducible.
 */
export type Orientation = 'horizontal' | 'vertical';
export type Stage = 0 | 1 | 2 | 3 | 4;

export interface Shape {
  stage: Stage;
  kind: 'point' | 'line' | 'seg' | 'node' | 'module' | 'grid';
  tag: 'circle' | 'path' | 'rect';
  cls: string;
  attrs: Record<string, string | number>;
}

export const viewBoxes: Record<Orientation, { w: number; h: number }> = {
  horizontal: { w: 1200, h: 320 },
  vertical: { w: 260, h: 640 },
};

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export function buildResolution(orientation: Orientation): Shape[] {
  const { w, h } = viewBoxes[orientation];
  const rand = mulberry32(20261206);
  const between = (a: number, b: number) => a + (b - a) * rand();
  const P = (u: number, v: number): [number, number] =>
    orientation === 'horizontal' ? [r1(u * w), r1(v * h)] : [r1(v * w), r1(u * h)];
  const pt = (u: number, v: number) => P(u, v).join(' ');
  /** Rectangle given in flow coordinates. */
  const rect = (u0: number, v0: number, u1: number, v1: number) => {
    const [x0, y0] = P(u0, v0);
    const [x1, y1] = P(u1, v1);
    return {
      x: Math.min(x0, x1),
      y: Math.min(y0, y1),
      width: r1(Math.abs(x1 - x0)),
      height: r1(Math.abs(y1 - y0)),
    };
  };
  /** Smooth path (Catmull-Rom → cubic Bézier) through flow points. */
  const smooth = (pts: [number, number][]) => {
    const xy = pts.map(([u, v]) => P(u, v));
    let d = `M${xy[0]!.join(' ')}`;
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[Math.max(0, i - 1)]!;
      const p1 = xy[i]!;
      const p2 = xy[i + 1]!;
      const p3 = xy[Math.min(xy.length - 1, i + 2)]!;
      const c1 = [r1(p1[0] + (p2[0] - p0[0]) / 6), r1(p1[1] + (p2[1] - p0[1]) / 6)];
      const c2 = [r1(p2[0] - (p3[0] - p1[0]) / 6), r1(p2[1] - (p3[1] - p1[1]) / 6)];
      d += ` C${c1.join(' ')} ${c2.join(' ')} ${p2.join(' ')}`;
    }
    return d;
  };

  const shapes: Shape[] = [];
  const add = (s: Shape) => shapes.push(s);
  const lanes = [0.25, 0.5, 0.75] as const;

  // Zone 0 — Business: scattered points and tangled relations.
  const scatter: [number, number][] = [];
  for (let i = 0; i < 30; i++) scatter.push([between(0.015, 0.185), between(0.07, 0.93)]);
  for (let i = 0; i < 9; i++) {
    const a = scatter[Math.floor(rand() * scatter.length)]!;
    const b = scatter[Math.floor(rand() * scatter.length)]!;
    add({
      stage: 0,
      kind: 'line',
      tag: 'path',
      cls: 'rl-tangle',
      attrs: {
        d: `M${pt(...a)} Q${pt(between(0, 0.2), between(0, 1))} ${pt(...b)}`,
        pathLength: 1,
      },
    });
  }
  for (const [u, v] of scatter) {
    const [cx, cy] = P(u, v);
    add({
      stage: 0,
      kind: 'point',
      tag: 'circle',
      cls: 'rl-dot rl-dot--complex',
      attrs: { cx, cy, r: r1(between(1.6, 3.2)) },
    });
  }
  const scribble: [number, number][] = [[0.02, between(0.3, 0.7)]];
  for (let i = 1; i < 7; i++) scribble.push([0.02 + i * 0.026, between(0.18, 0.82)]);
  scribble.push([0.2, 0.5]);
  add({
    stage: 0,
    kind: 'seg',
    tag: 'path',
    cls: 'rl-seg',
    attrs: { d: smooth(scribble), pathLength: 1 },
  });

  // Zone 1 — Analysis: points sorted into three clusters.
  lanes.forEach((lane) => {
    const [ccx, ccy] = P(0.3, lane);
    for (let i = 0; i < 6; i++) {
      const u = 0.3 + between(-0.045, 0.045);
      const v = lane + between(-0.085, 0.085);
      add({
        stage: 1,
        kind: 'line',
        tag: 'path',
        cls: 'rl-link',
        attrs: { d: `M${pt(u, v)} L${ccx} ${ccy}`, pathLength: 1 },
      });
      const [cx, cy] = P(u, v);
      add({
        stage: 1,
        kind: 'point',
        tag: 'circle',
        cls: 'rl-dot rl-dot--sorted',
        attrs: { cx, cy, r: 2.2 },
      });
    }
    add({
      stage: 1,
      kind: 'node',
      tag: 'circle',
      cls: 'rl-hub',
      attrs: { cx: ccx, cy: ccy, r: 4.5 },
    });
  });
  add({
    stage: 1,
    kind: 'seg',
    tag: 'path',
    cls: 'rl-seg',
    attrs: {
      d: smooth([
        [0.2, 0.5],
        [0.25, 0.45],
        [0.3, 0.5],
        [0.35, 0.53],
        [0.4, 0.5],
      ]),
      pathLength: 1,
    },
  });
  for (const lane of [0.25, 0.75]) {
    add({
      stage: 1,
      kind: 'line',
      tag: 'path',
      cls: 'rl-lane',
      attrs: {
        d: smooth([
          [0.3, lane],
          [0.35, lane + (lane < 0.5 ? 0.02 : -0.02)],
          [0.4, lane],
        ]),
        pathLength: 1,
      },
    });
  }

  // Zone 2 — Architecture: a grid, nodes snapped to it, orthogonal structure.
  for (let i = 0; i <= 10; i++) {
    const u = 0.4 + i * 0.02;
    add({
      stage: 2,
      kind: 'grid',
      tag: 'path',
      cls: 'rl-grid',
      attrs: { d: `M${pt(u, 0.12)} L${pt(u, 0.88)}` },
    });
  }
  for (const v of [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875]) {
    add({
      stage: 2,
      kind: 'grid',
      tag: 'path',
      cls: 'rl-grid',
      attrs: { d: `M${pt(0.4, v)} L${pt(0.6, v)}` },
    });
  }
  for (const lane of [0.25, 0.75]) {
    add({
      stage: 2,
      kind: 'line',
      tag: 'path',
      cls: 'rl-lane',
      attrs: { d: `M${pt(0.4, lane)} L${pt(0.6, lane)}`, pathLength: 1 },
    });
  }
  for (const [u, v0, v1] of [
    [0.44, 0.25, 0.75],
    [0.52, 0.25, 0.5],
    [0.56, 0.5, 0.75],
  ] as const) {
    add({
      stage: 2,
      kind: 'line',
      tag: 'path',
      cls: 'rl-lane',
      attrs: { d: `M${pt(u, v0)} L${pt(u, v1)}`, pathLength: 1 },
    });
  }
  for (const u of [0.44, 0.48, 0.52, 0.56]) {
    for (const v of lanes) {
      const [cx, cy] = P(u, v);
      add({
        stage: 2,
        kind: 'point',
        tag: 'rect',
        cls: 'rl-cell',
        attrs: { x: r1(cx - 3), y: r1(cy - 3), width: 6, height: 6 },
      });
    }
  }
  add({
    stage: 2,
    kind: 'seg',
    tag: 'path',
    cls: 'rl-seg',
    attrs: { d: `M${pt(0.4, 0.5)} L${pt(0.6, 0.5)}`, pathLength: 1 },
  });

  // Zone 3 — Engineering: modules assembled on the lanes, outputs converging.
  const modules = [
    [0.63, 0.17, 0.71, 0.33],
    [0.655, 0.41, 0.745, 0.59],
    [0.63, 0.67, 0.71, 0.83],
  ] as const;
  modules.forEach(([u0, v0, u1, v1]) => {
    add({ stage: 3, kind: 'module', tag: 'rect', cls: 'rl-module', attrs: rect(u0, v0, u1, v1) });
    for (const f of [0.3, 0.5, 0.7]) {
      const v = v0 + (v1 - v0) * f;
      const uEnd = u0 + (u1 - u0) * (f === 0.5 ? 0.78 : 0.55);
      add({
        stage: 3,
        kind: 'line',
        tag: 'path',
        cls: 'rl-detail',
        attrs: { d: `M${pt(u0 + 0.008, v)} L${pt(uEnd, v)}`, pathLength: 1 },
      });
    }
  });
  for (const lane of [0.25, 0.75]) {
    add({
      stage: 3,
      kind: 'line',
      tag: 'path',
      cls: 'rl-lane',
      attrs: { d: `M${pt(0.6, lane)} L${pt(0.63, lane)}`, pathLength: 1 },
    });
    add({
      stage: 3,
      kind: 'line',
      tag: 'path',
      cls: 'rl-lane',
      attrs: { d: `M${pt(0.71, lane)} L${pt(0.775, lane)} L${pt(0.775, 0.5)}`, pathLength: 1 },
    });
  }
  add({
    stage: 3,
    kind: 'seg',
    tag: 'path',
    cls: 'rl-seg',
    attrs: {
      d: `M${pt(0.6, 0.5)} L${pt(0.655, 0.5)} M${pt(0.745, 0.5)} L${pt(0.8, 0.5)}`,
      pathLength: 1,
    },
  });

  // Zone 4 — Value: one line, one node.
  add({
    stage: 4,
    kind: 'seg',
    tag: 'path',
    cls: 'rl-seg rl-seg--value',
    attrs: { d: `M${pt(0.8, 0.5)} L${pt(0.935, 0.5)}`, pathLength: 1 },
  });
  const [vx, vy] = P(0.945, 0.5);
  add({ stage: 4, kind: 'node', tag: 'circle', cls: 'rl-halo', attrs: { cx: vx, cy: vy, r: 30 } });
  add({ stage: 4, kind: 'node', tag: 'circle', cls: 'rl-ring', attrs: { cx: vx, cy: vy, r: 16 } });
  add({ stage: 4, kind: 'node', tag: 'circle', cls: 'rl-value', attrs: { cx: vx, cy: vy, r: 7 } });

  return shapes;
}
