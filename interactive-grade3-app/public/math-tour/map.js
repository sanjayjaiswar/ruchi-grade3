// The Modern AI voyage renderer, with the seven math strands as hubs.
import { worlds, chapters } from './course.js';
const short = [
  'Rounding',
  'Addition',
  'Subtraction',
  'Equal rows',
  'Zero & one',
  'Facts',
  'Split arrays',
  'Grouping',
  'Tens',
  'Sharing',
  'Related facts',
  'Division',
  'Patterns',
  'Covering',
  'Rows & area',
  'Add areas',
  'Stories',
  'Two steps',
  'Graphs',
  'Equal parts',
  'Number line',
  'Equivalence',
  'Wholes',
  'Unit fractions',
  'Compare',
  'Line plots',
  'Time',
  'Liters',
  'Mass',
  'Triangles',
  'Quadrilaterals',
  'Perimeter',
  'Equal areas',
];
const areas = worlds.map(([name, , color], i) => ({
  name,
  color,
  i,
  ts: chapters
    .filter((c) => c.world === i)
    .map((c) => ({
      i: c.n,
      short: short[c.n - 1],
      chapters: c.lines.map((x) => ({ body: x.split(/[.?]/).filter(Boolean) })),
    })),
}));
const scenes = areas.map((a) => ({ a: a.i, lead: a.name }));
const glyph = [
  'M4 8h16M4 16h16M10 3L7 21M17 3l-3 18',
  'M5 5l14 14M19 5L5 19',
  'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
  'M3 3v18h18M7 17v-5M12 17V7M17 17V4',
  'M12 2v10h10a10 10 0 1 1-10-10ZM16 2v6h6Q21 3 16 2',
  'M2 16L16 2l6 6-14 14zM6 12l3 3M10 8l2 2M13 5l3 3',
  'M12 3l10 17H2zM5 15h5v5',
].map((d) => new Path2D(d));
const TAU = Math.PI * 2,
  clamp = (n, a, b) => Math.max(a, Math.min(b, n)),
  fade = (t) => {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  };
const isDaylight = () => document.documentElement.dataset.tourTheme === 'light';
const stars = Array.from({ length: 160 }, () => [Math.random(), Math.random(), Math.random()]);
let focus = -1,
  w,
  hgt,
  ctx,
  cx,
  cy,
  orb = 30,
  hot = [],
  hovered = '',
  filmT,
  filmZoom,
  worldTop = 0,
  worldBottom = 0,
  playMap,
  playSubject,
  goFilm;
function glow(c, x, y, r, col, alpha) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, col + '00');
  c.globalAlpha = isDaylight() ? alpha * 0.39 : alpha;
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.globalAlpha = 1;
}
function dot(c, x, y, r, color, alpha = 1) {
  c.beginPath();
  c.arc(x, y, isDaylight() && r < 6 ? r * 1.16 : r, 0, TAU);
  c.fillStyle = color;
  c.globalAlpha = isDaylight() ? Math.min(1, alpha * 1.15) : alpha;
  c.fill();
  c.globalAlpha = 1;
}
function ring(x, y, r, c, a, l = 1) {
  ctx.lineWidth = isDaylight() ? l * 1.15 : l;
  ctx.strokeStyle = c;
  ctx.globalAlpha = isDaylight() ? Math.min(1, a * 1.35) : a;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 1;
}
function line(a, b, col, alpha, bend = 0, weight = 1, pulse = -1) {
  if (
    Math.max(a.x, b.x) < -w * 0.3 ||
    Math.min(a.x, b.x) > 1.3 * w ||
    Math.max(a.y, b.y) < -hgt * 0.3 ||
    Math.min(a.y, b.y) > 1.3 * hgt
  )
    return;
  const mx = (a.x + b.x) / 2 + (a.y - b.y) * bend,
    my = (a.y + b.y) / 2 + (b.x - a.x) * bend;
  ctx.globalAlpha = isDaylight() ? Math.min(1, alpha * 1.42) : alpha;
  ctx.lineWidth = isDaylight() ? weight * 1.24 : weight;
  ctx.strokeStyle = col;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.quadraticCurveTo(mx, my, b.x, b.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (pulse >= 0) {
    const u = pulse % 1,
      d = 1 - u,
      x = d * d * a.x + 2 * u * d * mx + u * u * b.x,
      y = d * d * a.y + 2 * u * d * my + u * u * b.y;
    if (weight > 1.1) glow(ctx, x, y, 10, col, 0.9);
    dot(
      ctx,
      x,
      y,
      weight > 1.1 ? 2.4 : 1.25,
      weight > 1.1 ? '#edffff' : col,
      Math.min(1, alpha * 2),
    );
  }
}
function visible(p, r = 55) {
  return p.x > -r && p.y > -r && p.x < w + r && p.y < hgt + r;
}
function hit(p, r, fn, title, sub, key, box) {
  hot.push({ p, r, fn, title, sub, key, box });
}
function nucleus(t) {
  const light = document.documentElement.dataset.tourTheme === 'light';
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(orb, orb);
  glow(ctx, 0, 0, 1.6, '#20dfcd', 0.27);
  dot(ctx, 0, 0, 0.85, '#071c2a', 0.92);
  ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
  for (let k = 0; k < 30; k++) {
    const a = (k * TAU) / 30;
    ctx.beginPath();
    for (let j = 0; j <= 76; j++) {
      const b = (j * TAU) / 76;
      const r =
        0.77 +
        0.12 * Math.sin(3 * b + 1.65 * t + a) +
        0.065 * Math.cos(4 * b - t + 2 * a) +
        0.04 * Math.sin(b + a * 3 + t);
      const x = r * Math.cos(b) + 0.09 * Math.sin(a + t + b),
        y = r * Math.sin(b) + 0.085 * Math.cos(a - t - 2 * b);
      if (!j) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.lineWidth = 0.007;
    ctx.strokeStyle = light
      ? k % 3
        ? '#167f978c'
        : '#3f65b8a0'
      : k % 3
        ? '#3affd840'
        : '#6990ff69';
    ctx.stroke();
  }
  for (let i = 0; i < 320; i++) {
    const f = (i + 0.5) / 320,
      lat = Math.acos(1 - 2 * f),
      theta = i * 2.39996 + t * 0.48;
    const x = Math.sin(lat) * Math.cos(theta),
      z = Math.sin(lat) * Math.sin(theta),
      y = Math.cos(lat);
    const r = 0.94 + 0.08 * Math.sin(5 * y + t * 2 + z) + 0.04 * Math.sin(6 * x + t);
    dot(
      ctx,
      (x * 0.91 - y * 0.415) * r,
      (y * 0.91 + x * 0.415) * r,
      0.006 + (0.008 * (z + 1)) / 2,
      '#85ffed',
      0.24 + 0.35 * (z + 1),
    );
  }
  glow(ctx, 0, 0, 0.7, '#20e5cc', 0.29);
  ctx.rotate(t * 0.14);
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    ctx.moveTo(0, -0.29);
    ctx.quadraticCurveTo(0.023, -0.023, 0.29, 0);
    ctx.rotate(Math.PI / 2);
  }
  ctx.fillStyle = light ? '#16959c' : '#ccfff8';
  ctx.fill();
  ctx.restore();
}
function bubble(text, x, y, col, font, bg = '#0b1322', border = '#25384e', pad = 10) {
  ctx.font = '600 ' + font + 'px Arial';
  const actual = parseFloat(String(ctx.font).match(/([\d.]+)px/)?.[1] || font);
  const len = Math.min(w - 8, ctx.measureText(text).width + 2 * pad),
    hh = actual + 12;
  y = clamp(y, hh / 2 + 1, hgt - hh / 2 - 1);
  x = clamp(x, len / 2 + 3, w - len / 2 - 3);
  ctx.beginPath();
  ctx.roundRect(x - len / 2, y - hh / 2, len, hh, hh / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = col;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1, len - 2 * pad);
  return { x, y, width: len, height: hh };
}
function paintWorld(j, u, part, bounds = null) {
  const mapW = bounds?.width ?? w,
    small = mapW < 600,
    z = filmZoom,
    t = filmT,
    mx = mapW * 0.5,
    top = worldTop,
    bottom = worldBottom,
    H = hgt - top - bottom,
    my = top + H * 0.5;
  const r = Math.min(mapW * 0.49, H * 0.48, bounds?.radius ?? Infinity),
    ax = bounds?.width ? Math.min(mapW * 0.475, H * 0.94) : Math.min(r * 1.88, w * 0.475),
    ay = Math.min(H * 0.43, r * 1.1);
  const R = clamp(r * 0.093, small ? 15 : 19, 37),
    s = scenes[j],
    primary = s && areas[s.a],
    zoom = 1 + z * 2.75;
  const buildTime = j >= 0 ? Math.max(t, 2.2) : t;
  const offset = buildTime < 2.2 ? (1 - fade(buildTime / 2.2)) * 0.24 : 0;
  const angle = (k) => (TAU * k) / 7 - Math.PI / 2 + offset;
  const hubs = scenes.map((sc, i) => ({
    x: Math.cos(angle(i)) * 0.645,
    y: Math.sin(angle(i)) * 0.645,
  }));
  const centerPoint = s ? hubs[j] : { x: 0, y: 0 },
    intro = buildTime < 2.2 ? 0.78 + 0.22 * fade(buildTime / 2.2) : 1;
  const at = (x, y) => ({
    x: mx + ax * (x - centerPoint.x * z) * zoom * intro,
    y: my + ay * (y - centerPoint.y * z) * zoom * intro,
  });
  const c = at(0, 0),
    p = hubs.map((h) => at(h.x, h.y));
  ctx.clearRect(0, 0, w, hgt);
  hot = [];
  for (const [x, y, b] of stars) {
    const px = ((x - centerPoint.x * z * 0.11 + 0.003 * t * b + 2) % 1) * w,
      py = ((y - centerPoint.y * z * 0.11 + 2) % 1) * hgt;
    dot(
      ctx,
      px,
      py,
      0.4 + b * 0.8,
      '#b8d3ff',
      0.13 + b * 0.23 + 0.09 * Math.sin(t * 1.7 + x * 110),
    );
  }
  const ink = primary?.color || '#74e8da';
  for (const rad of [0.43, 0.66, 0.94]) {
    ctx.save();
    ctx.setLineDash([1.8, 6]);
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, ax * zoom * rad * intro, ay * zoom * rad * intro, 0, 0, TAU);
    ctx.strokeStyle = '#9dc6e532';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < 7; i++) {
    const a = areas[scenes[i].a],
      col = a.color,
      v = p[i],
      vAngle = angle(i),
      lit = i === j;
    line(c, v, col, 0.48, 0.1, 1.5, t * 0.51 + i * 0.24);
    line(c, v, col, 0.25, -0.15, 0.9, t * 0.28 + i * 0.28);
    line(v, p[(i + 1) % 7], col, 0.62, -0.18, 1.5, t * 0.37 + i / 7);
    if (i % 2 === 0) line(v, p[(i + 3) % 7], col, 0.18, 0.33, 0.8, t * 0.15 + i);
    const count = a.ts.length;
    a.ts.forEach((q, b) => {
      const phi = vAngle + (b / (count - 1) - 0.5) * 2.47,
        rad =
          (0.178 + 0.04 * Math.cos(b * 4.7) + 0.008 * Math.sin(t * 1.65 + i + b)) *
          (0.26 + 0.74 * fade((buildTime - 0.05 * i) / 0.87));
      const x = hubs[i].x + rad * Math.cos(phi),
        y = hubs[i].y + rad * Math.sin(phi),
        pos = at(x, y);
      if (!visible(pos, 120 * zoom)) return;
      line(v, pos, col, 0.66, 0.09, 1.02, (t * 0.46 + b * 0.17) % 1);
      q.chapters.forEach((ch, n) => {
        const beta = phi + (n - (q.chapters.length - 1) / 2) * 0.38,
          length =
            (0.083 + 0.033 * Math.cos(b * 2.5 + n * 1.13)) *
            (0.1 + 0.9 * fade((buildTime - 0.12 * i) / 1.05));
        const xx = x + length * Math.cos(beta),
          yy = y + length * Math.sin(beta),
          leaf = at(xx, yy);
        line(pos, leaf, col, 0.45, -0.09, 0.8);
        if (z < 0.58) {
          for (let b = 0; b < ch.body.length; b++) {
            const theta = beta + (b - (ch.body.length - 1) * 0.5) * 1.05;
            const branch = at(xx + 0.038 * Math.cos(theta), yy + 0.038 * Math.sin(theta));
            line(leaf, branch, col, 0.34, 0.1, 0.8);
            dot(ctx, branch.x, branch.y, small ? 0.85 : 1.35, col, 0.7);
          }
        }
        dot(
          ctx,
          leaf.x,
          leaf.y,
          small ? 1.4 : 2.15,
          n % 3 ? col : '#fbffff',
          0.6 + 0.34 * Math.sin(t * 2 + n + b),
        );
      });
      glow(ctx, pos.x, pos.y, small ? 9 : 15, col, 0.48);
      dot(ctx, pos.x, pos.y, small ? 2.35 : 3.75, col, 0.96);
      if (z < 0.22)
        hit(pos, small ? 6 : 10, () => playSubject(q.i), q.short, a.name, 'member' + q.i);
    });
  }
  if (z < 0.93 && visible(c, orb * 2 + 110)) {
    cx = c.x;
    cy = c.y;
    orb = clamp(r * 0.22, bounds?.width ? 20 : 30, 83) * zoom * intro;
    nucleus(t);
    if (z < 0.5 && H > 370)
      bubble(
        'Grade 3',
        cx,
        cy + orb + (bounds?.width ? 2 : 9),
        '#b8fff5',
        small ? 15 : 21,
        '#08141ddd',
        '#215751',
      );
    hit(c, orb, () => playMap(), 'Play the whole map', 'Grade 3', 'core');
  }
  for (let i = 0; i < 7; i++) {
    const a = areas[scenes[i].a],
      v = p[i],
      col = a.color,
      lit = j === i || focus === i,
      sz = R * (1 + 0.26 * z);
    if (!visible(v, 120)) continue;
    const strength = lit || hovered === 'hub' + i;
    glow(ctx, v.x, v.y, sz * 3.65, col, strength ? 0.66 : 0.38);
    ring(
      v.x,
      v.y,
      sz + 3 + ((t * 11 + i * 2) % 13),
      col,
      0.36 * (1 - ((t * 11 + i * 2) % 13) / 13),
      1.5,
    );
    dot(ctx, v.x, v.y, sz, '#08101e');
    dot(
      ctx,
      v.x,
      v.y,
      sz,
      col,
      strength ? (isDaylight() ? 0.55 : 0.92) : isDaylight() ? 0.22 : 0.14,
    );
    ring(v.x, v.y, sz, col, 1, 1.8);
    ctx.save();
    ctx.translate(v.x, v.y);
    ctx.scale(sz * 0.052, sz * 0.052);
    ctx.translate(-12, -12);
    ctx.strokeStyle = strength ? '#061321' : col;
    ctx.lineWidth = 1.85;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(glyph[a.i]);
    ctx.restore();
    const font = small || H < 295 ? 12 : clamp(w * 0.014, 14, 18);
    let labelX = v.x,
      labelY = v.y + sz + (small ? 16 : 21);
    if (H < 445 && mapW > 585 && i !== 0) {
      labelX += Math.sign(v.x - mx) * (sz + 68);
      labelY = v.y;
    } else if (i === 3 || i === 4) labelY = Math.min(labelY, hgt - worldBottom - 14);
    if (bounds?.width) {
      const direction = angle(i),
        horizontal = Math.abs(Math.cos(direction)) > 0.59;
      if (horizontal) {
        ctx.font = '600 ' + font + 'px Arial';
        labelX =
          v.x + Math.sign(Math.cos(direction)) * (sz + 10 + ctx.measureText(a.name).width / 2);
        labelY = v.y;
      } else labelY = v.y + Math.sign(Math.sin(direction)) * (sz + 14);
    }
    const box = bubble(
      a.name,
      labelX,
      labelY,
      '#f6faff',
      font,
      '#080f1cf5',
      col + '6e',
      small ? 7 : 12,
    );
    hit(v, sz + 4, () => goFilm(i), scenes[i].lead, a.name, 'hub' + i, box);
  }

  if (s && z > 0.45) {
    hot = [];
    const alpha = fade((z - 0.45) / 0.42);
    ctx.fillStyle = (isDaylight() ? 'rgba(237,245,252,' : 'rgba(6,11,20,') + alpha * 0.93 + ')';
    ctx.fillRect(0, 0, w, hgt);
    const a = areas[s.a],
      dist = Math.min(mapW * 0.374, H * 0.39),
      distX = Math.min(mapW * 0.36, H * 0.75);
    for (const [k, item] of a.ts.entries()) {
      const ang = (k * TAU) / a.ts.length - Math.PI / 2;
      const pt =
        small && a.ts.length > 5
          ? {
              x: mx + (k % 2 ? 1 : -1) * mapW * 0.31,
              y: my + H * 0.81 * (Math.floor(k / 2) / (Math.ceil(a.ts.length / 2) - 1) - 0.5),
            }
          : { x: mx + distX * Math.sin(ang), y: my + dist * Math.cos(ang) * 0.93 };
      line({ x: mx, y: my }, pt, a.color, 0.8, 0.1, 1.35, t * 0.65 + 0.16 * k);
      const box = bubble(
        item.short,
        pt.x,
        pt.y,
        a.color,
        small ? 10.6 : 15,
        '#0d1627',
        a.color + '75',
        small ? 4 : 8,
      );
      hit(pt, 15, () => playSubject(item.i), item.short, a.name, 'tapTopic' + k, box);
    }
    bubble(a.name, mx, my, '#091320', small ? 12 : 24, a.color, a.color, 12);
  }
}
export function mountMap(canvas, home, topic, lesson) {
  ctx = canvas.getContext('2d');
  playMap = home;
  goFilm = topic;
  playSubject = lesson;
  function target(e) {
    const b = canvas.getBoundingClientRect(),
      x = e.clientX - b.left,
      y = e.clientY - b.top;
    return hot
      .slice()
      .reverse()
      .find(
        ({ p, r, box }) =>
          Math.hypot(x - p.x, y - p.y) < r ||
          (box && Math.abs(x - box.x) <= box.width / 2 && Math.abs(y - box.y) <= box.height / 2),
      );
  }
  canvas.onpointermove = (e) => {
    const t = target(e);
    hovered = t?.key;
    canvas.style.cursor = t ? 'pointer' : 'default';
    canvas.title = t?.title || '';
  };
  canvas.onclick = (e) => target(e)?.fn();
  return (j, time, reduced, active = -1) => {
    w = canvas.clientWidth;
    hgt = canvas.clientHeight;
    if (!w || !hgt) return;
    const d = Math.min(devicePixelRatio, 1.5);
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(hgt * d)) {
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(hgt * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    focus = active;
    worldTop =
      active >= 0 ? 0 : Math.min(hgt * 0.22, document.getElementById('headline').offsetHeight + 8);
    worldBottom =
      active >= 0
        ? 0
        : Math.min(
            hgt * 0.31,
            document.getElementById('voiceLine').offsetHeight +
              document.getElementById('actions').offsetHeight +
              15,
          );
    filmT = reduced ? 5 : time;
    filmZoom = j < 0 ? 0 : fade(filmT / 2);
    paintWorld(j, 0, 0);
  };
}
