import { courseModel } from './geometry.js';
// Each row follows one session of the Worktext, in printed order.
const diagrams = [
  ['round 380 390 384', 'round 30 40 37', 'round 200 300 236', 'round 800 900 879'],
  ['sum 147 212', 'sum 130 280', 'sum 225 229', 'sum 317 179'],
  ['sum 475 134 -1', 'sum 365 186 -1', 'steps 137 140 200 205', 'sum 385 158 -1', 'sum 805 279 -1'],
  ['build 3 4', 'build 4 5', 'build 5 8'],
  ['build 6 10', 'build 3 5', 'build 6 0', 'build 7 2'],
  ['build 3 4', 'split 3 8 1', 'split 4 5 2', 'build 4 6', 'split 4 7 2'],
  ['split 7 7 6', 'split 7 8 5', 'split 8 6 4', 'build 8 9', 'split 8 7 4'],
  ['regroup 4 2 5', 'turn 5 4', 'regroup 2 5 3', 'regroup 8 2 5', 'regroup 2 3 7'],
  ['build 4 2 0 10', 'build 4 4 0 10', 'build 9 3 0 10'],
  ['share 2 4', 'pack 5 4', 'share 2 8'],
  ['build 4 3', 'share 3 5', 'pack 4 6'],
  ['pack 6 9', 'pack 8 5', 'table 4 6', 'pack 5 6'],
  ['steps 8 16 24 32', 'steps 8 12 16 20', 'steps 0 5 10'],
  ['area 2 3', 'area 3 4', 'area 2 4'],
  ['area 5 3', 'area 3 4', 'area 9 9', 'area 9 8'],
  ['composite 2 2 2 1', 'composite 3 5 3 4', 'composite 3 2 2 2', 'tape 50 20 50'],
  ['share 3 8', 'share 4 6', 'pack 7 6', 'area 6 8', 'share 6 7'],
  ['story 1', 'story 2', 'story 3', 'story 4', 'story 5'],
  [
    'picture 3 12|Votes',
    'picture 4 16|Animals',
    'bars 10 60 90|Monday|Tuesday',
    'bars 5 30|Pilot whales',
    'picture 2 18 12|Wolves|Leopards',
  ],
  ['strip 1 3', 'strip 6 8', 'equal-area 4 4 4'],
  ['line 1 4', 'line 5 6', 'line 7 8'],
  ['equivalent 1 2 2 4', 'equivalent 1 3 2 6', 'equivalent 1 4 2 8'],
  ['equivalent 1 2 2 4', 'equivalent 1 4 2 8', 'strip 8 4', 'strip 4 1', 'equivalent 1 2 4 8'],
  ['compare 1 4 2 4', 'compare 1 6 1 2', 'different'],
  ['compare 4 6 5 6', 'compare 4 8 4 6', 'compare 1 4 3 4'],
  [
    'lineplot 1 1 2 2|3 in|4 in|5 in',
    'ruler',
    'lineplot 1 1 2 1 1 0 2 1|1¼|1½|1¾|2|2¼|2½|2¾',
    'lineplot 1 1 2 2 3 1|½|¾|1|1¼|1½',
  ],
  ['read 512', 'read 763', 'elapsed 210 257', 'back 280 320', 'elapsed 580 632'],
  ['liquid 5 0 5', 'liquid 8 1 7', 'cans', 'build 7 1 0 10'],
  ['mass 1 5 0|g|Glasses', 'mass 1 6 0|kg|Watermelon', 'sum 70 40', 'build 4 2'],
  ['attributes 1 2 0', 'attributes 1 0 3', 'attributes 2'],
  ['attributes 3 2', 'attributes 1 2', 'attributes 3', 'attributes 2'],
  [
    'tape 60 40 60 40',
    'tape 7 2 5 2 2 5',
    'compare-perimeter 4 4 2 8',
    'compare-area 2 4 1 5',
    'compare-area 4 6 3 7',
  ],
  ['halves', 'equivalent 2 8 1 4', 'equal-area 4 2 4'],
];
export function bookModel(a) {
  const [desc, ...labels] = diagrams[a.lesson - 1][a.session - 1].split('|');
  const [variant, ...args] = desc.split(' '),
    values = args.map(Number);
  const kinds = {
    round: 'line',
    sum: 'place',
    line: 'fraction',
    strip: 'fraction',
    equivalent: 'fraction',
    compare: 'fraction',
    picture: 'graph',
    bars: 'graph',
    lineplot: 'graph',
    elapsed: 'clock',
    back: 'clock',
    read: 'clock',
    liquid: 'measure',
    mass: 'measure',
    composite: 'shape',
    'compare-perimeter': 'shape',
    'compare-area': 'shape',
    'equal-area': 'shape',
    attributes: 'shape',
  };
  return { variant, values, labels, kind: kinds[variant] || 'groups' };
}
export const blank = () => ({ delta: 0, choice: 0, counts: [], action: 0 });
const clamp = (x) => Math.min(1, Math.max(0, x));
const each = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const escape = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const text = (x, y, s, size = 25, c = 'ink') =>
  `<text x="${x}" y="${y}" fill="var(--${c})" style="font-size:${size}px">${escape(s)}</text>`;
const box = (x, y, w, h, c = 'blue', r = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--${c})" rx="${r}"/>`;
const line = (x, y, u, v, c = 'ink') =>
  `<path d="M${x} ${y}L${u} ${v}" stroke="var(--${c})" stroke-width="3"/>`;
const stories = [
  ['New shirts', '4 × 8', '438 + 32', '470 shirts', [8, 8, 8, 8]],
  ['Cans', '12 + 3', '15 ÷ 5', '3 rows', [12, 3]],
  ['Money raised', '8 × $9', '$250 − $72', '$178 to go', Array(8).fill(9)],
  ['Second climb', '152 + 12', '152 + 164', '316 steps', [152, 12]],
  ['Berries left', '140 − 105', '35 ÷ 5', '7 bags', [105, 35]],
];
function special(spec, p, a, book) {
  const { values: v, variant: m } = spec;
  if (m === 'story' || spec.kind === 'story') {
    const [name, first, next, result, parts] = stories[a.session - 1],
      w = 512 / parts.length;
    return {
      pic:
        text(320, 54, name) +
        each(
          parts.length,
          (i) =>
            `<g opacity="${clamp(4 * p - (i * 2) / parts.length + 0.15)}">` +
            box(64 + i * w, 82, w - 5, 67, i % 2 ? 'amber' : 'teal') +
            text(62 + i * w + w / 2, 124, parts[i]) +
            '</g>',
        ) +
        text(
          320,
          211,
          first + (p >= 1 ? ' = ' + [32, 15, 72, 164, 35][a.session - 1] : ' = ?'),
          33,
        ) +
        (p >= 1.1 ? text(320, 267, next + (p > 1.93 ? ' = ' + result : ' = ?'), 29) : ''),
      result,
    };
  }
  if (m === 'steps') {
    const dx = 480 / (v.length - 1);
    return {
      pic:
        line(80, 171, 560, 171) +
        each(
          v.length,
          (i) =>
            line(80 + i * dx, 160, 80 + i * dx, 182) +
            text(80 + i * dx, 223, i === v.length - 1 && p < 1.7 ? '?' : v[i]) +
            (i
              ? `<g opacity="${clamp(p * 2.5 - (i - 1))}"><path d="M${80 + (i - 1) * dx} 151q${dx / 2} -105 ${dx} 0" fill="none" stroke="var(--blue)" stroke-width="5"/>` +
                text(80 + (i - 0.5) * dx, 80, '+' + (v[i] - v[i - 1])) +
                '</g>'
              : ''),
        ),
      result: v.join(' → '),
    };
  }
  if (m === 'tape') {
    const w = 540 / v.length;
    return {
      pic:
        each(
          v.length,
          (i) =>
            box(50 + w * i, 107, w - 4, 82, i % 2 ? 'amber' : 'teal') +
            text(48 + w * (i + 0.5), 160, v.length === 6 && i === 5 && p < 1.8 ? '?' : v[i], 30),
        ) +
        box(50, 202, p * 268, 7, 'violet') +
        text(
          320,
          255,
          v.length === 6 ? 'Total = 23 ft' : v.length === 4 ? 'Around the field' : 'Total area',
        ),
      result: v.join(' + ') + ' = ' + v.reduce((x, y) => x + y),
    };
  }
  if (m === 'ruler')
    return {
      pic:
        box(60, 127, 520, 87, 'amber') +
        each(
          13,
          (i) =>
            line(80 + 40 * i, 127, 80 + 40 * i, i % 4 ? 148 : 168) +
            (i % 4 ? '' : text(80 + 40 * i, 199, i / 4)),
        ) +
        box(60 + 20 * clamp(p), 70, 360, 42, 'teal') +
        text(320, 264, '4 steps per inch'),
      result: 'Each small step is ¼ inch',
    };
  if (m === 'different')
    return {
      pic:
        each(2, (i) => {
          let w = i ? 119 + 55 * clamp(p) : 119;
          return (
            each(i + 2, (j) =>
              box(59 + j * w, 68 + 101 * i, w - 3, 64, j ? 'pale' : i ? 'teal' : 'blue'),
            ) + text(59 + w / 2, 109 + i * 101, i ? '1/3' : '1/2')
          );
        }) + text(320, 284, 'Different wholes'),
      result: 'Check the sizes of the two wholes first',
    };
  if (m === 'halves')
    return {
      pic:
        box(72, 55, 194, 194, 'pale', 0) +
        box(72, 55, 97, 194, 'teal', 0) +
        box(364, 55, 194, 194, 'pale', 0) +
        `<path d="M364 55v194h194Z" fill="var(--blue)" opacity="${clamp(p)}"/>` +
        text(170, 287, '½') +
        text(461, 287, '½'),
      result: '1/2 = 1/2',
    };
  if (m === 'cans' || (!book && a.lesson === 28 && a.session === 3)) {
    let count = book
      ? Math.min(4, Math.round(2 * p))
      : Math.round(p < 1.35 ? p / 1.35 : 1 + ((p - 1.35) * 3) / 0.65);
    return {
      pic:
        box(58, 45, 158, 190, 'pale') +
        box(62, 230 - 45 * (4 - count), 150, 45 * (4 - count)) +
        text(136, 271, 8 - count * 2 + ' L') +
        each(
          4,
          (i) =>
            box(258 + i * 85, 153, 74, 82, i < count ? 'teal' : 'pale') +
            text(295 + i * 85, 270, '2 L'),
        ),
      result: '8 L ÷ 2 L = 4 cans',
    };
  }
}
function mark(m) {
  if (m.alpha <= 0) return '';
  const c = 'var(--' + m.tone + ')',
    o = ' opacity="' + m.alpha + '"';
  if (m.shape === 'rect')
    return `<rect x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" rx="3" fill="${c}"${o}/>`;
  if (m.shape === 'circle') return `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="${c}"${o}/>`;
  if (m.shape === 'text')
    return `<text x="${m.x}" y="${m.y}" fill="${c}"${o} style="font-size:${m.id.match(/^(n\d+-|r\d|c\d|scale|attribute|unknown|weight)/) ? 17 : /^(x\d+-|key|length|total)/.test(m.id) ? 26 : 22}px">${escape(m.text)}</text>`;
  if (m.shape === 'line')
    return `<line x1="${m.x}" x2="${m.w}" y1="${m.y}" y2="${m.h}" stroke="${c}" stroke-width="${['min', 'hour'].includes(m.id) ? 6 : m.tone === 'line' ? 2 : 3.5}"${o}/>`;
  let fill = /^(base|object|shape)/.test(m.id);
  return `<path d="${m.d}" ${m.angle !== undefined ? 'transform="translate(' + m.x + ' ' + m.y + ') rotate(' + m.angle + ')"' : ''} fill="${fill ? c : 'none'}" stroke="${c}" stroke-width="3"${o}/>`;
}
export function renderModel(a, book, p, trial = null) {
  let spec = book ? bookModel(a) : a.model;
  const lab = !!trial,
    t = trial || blank(),
    key = a.lesson + '.' + a.session;
  if (!book && !lab) {
    if (key === '1.1' && p > 1.17)
      ((spec = { kind: 'line', variant: 'round', values: [300, 400, 368] }), (p = 0.9));
    if (key === '10.3' && p > 1.55) spec = { kind: 'groups', variant: 'pack', values: [6, 3] };
    if (key === '14.3' && p > 1.6) spec = { kind: 'groups', variant: 'area', values: [3, 4] };
    if (key === '28.2') spec = { kind: 'groups', variant: 'area', values: [2, 4] };
  }
  const [x, y] = spec.values;
  if (spec.kind === 'clock' && y === undefined && x % 5 === 0 && !lab) {
    const clock = courseModel(spec, p, t, lab);
    const h = clock.marks.find((m) => m.id === 'min');
    if (h && p < 1) {
      h.w = h.x + 53 * Math.sin((((x % 60) * Math.PI) / 30) * p);
      h.h = h.y - 53 * Math.cos((((x % 60) * Math.PI) / 30) * p);
      clock.marks = clock.marks.filter((m) => m.id !== 'time');
    }
    return { pic: clock.marks.map(mark).join(''), result: clock.result, view: '167 5 306 305' };
  }
  if (spec.kind === 'clock' && y && !lab) {
    const stop = spec.variant === 'back' ? Math.floor(y / 60) * 60 : Math.ceil(x / 60) * 60;
    const mid = (spec.variant === 'back' ? y - stop : stop - x) / (y - x);
    if (mid > 0 && mid < 1)
      p =
        2 *
        (p < 0.85 ? (mid * p) / 0.85 : mid + (1 - mid) * clamp((p - 0.85) / (book ? 1.15 : 0.65)));
  }
  const s = (spec.kind === 'story' || !lab) && special(spec, p, a, book);
  if (s) return s;
  const { marks, result } = courseModel(spec, p, t, lab);
  if (key === '33.3' && !book && !lab && p < 1.35)
    for (let m of marks) if (m.id === 'atile6' || m.id === 'atile7') m.tone = 'blue';
  if (key === '20.3' && book)
    for (let m of marks) if (m.id.startsWith('atile') && +m.id.slice(5) > 3) m.tone = 'line';
  let view = '0 0 640 310';
  if (spec.kind === 'shape' && ['equal-area', 'perimeter', 'missing-side'].includes(spec.variant)) {
    const w = Math.max(310, Math.min(640, (y + (trial?.delta || 0)) * 42 + 104));
    view = [320 - w / 2, 33, w, 279].join(' ');
  }
  if (spec.kind === 'groups' && !['table', 'regroup'].includes(spec.variant) && !lab) {
    const w = Math.min(640, Math.max(356, 32 * Math.max(x, y) + 86));
    view = [320 - w / 2, 5, w, 270].join(' ');
  }
  if (spec.kind === 'graph' && spec.variant === 'lineplot') view = '18 2 604 276';
  if (spec.kind === 'fraction' && spec.variant !== 'line') view = '24 25 592 249';
  if (spec.kind === 'clock' && !y) view = '167 5 306 305';
  if (spec.kind === 'shape' && spec.variant === 'attributes' && spec.values.length === 1)
    view = '179 34 282 254';
  if (spec.kind === 'measure' && spec.variant === 'liquid') view = '32 15 508 290';
  if (spec.kind === 'line') view = '0 60 640 244';
  if (spec.kind === 'groups' && spec.variant === 'table') view = '151 -5 338 306';
  return { pic: marks.map(mark).join(''), result, view };
}
