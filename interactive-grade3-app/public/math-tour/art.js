import { worlds } from './course.js';
const ink = '#16294c',
  blue = '#2493e6',
  sky = '#89d6ff',
  mint = '#32caac',
  gold = '#ffbd40',
  rose = '#ff7896',
  violet = '#9572ec',
  milk = '#fff',
  pale = '#dceaf6',
  teal = '#0c877b';
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const G = (x, y, content, s = 1, r = 0) =>
  '<g transform="translate(' +
  x +
  ' ' +
  y +
  ') rotate(' +
  r +
  ') scale(' +
  s +
  ')">' +
  content +
  '</g>';
const R = (x, y, w, h, c, r = 8, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
const O = (x, y, r, c, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const P = (d, c = 'none', st = 'none', w = 3, extra = '') =>
  `<path d="${d}" fill="${c}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const L = (x, y, X, Y, c = ink, w = 4) => P('M' + x + ' ' + y + 'L' + X + ' ' + Y, 'none', c, w);
const T = (x, y, str, size = 27, c = ink, weight = 850) =>
  `<text text-anchor="middle" x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${c}">${str}</text>`;
const pop = (s, i = 0, kind = 'pop') =>
  `<g class="${kind}" style="animation-delay:${i * 0.105}s">${s}</g>`;
const trace = (d, c, w = 7) => P(d, 'none', c, w, 'class="trace" pathLength="1"');
const ring = (x, y, r, c, w = 3) => O(x, y, r, 'none', `stroke="${c}" stroke-width="${w}"`);
const dot = (x, y, r, c) =>
  O(x, y + 2, r, ink, 'opacity=".16"') +
  O(x, y, r, c) +
  O(x - r * 0.27, y - r * 0.33, r * 0.25, '#fff8');
const star = P('M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12', milk);
const face =
  O(-17, -4, 5, ink) +
  O(17, -4, 5, ink) +
  O(-18, -6, 1.7, milk) +
  O(16, -6, 1.7, milk) +
  P('M-7 6 Q0 15 7 6', 'none', ink, 3.5) +
  O(-26, 4, 5, '#ff837d') +
  O(26, 4, 5, '#ff837d');
export const rocket = G(
  0,
  0,
  P('M-13 1Q-34 13 -30 31L-10 23 M13 1Q34 13 30 31L10 23', '#ff6250') +
    P('M-9 21Q-13 39 0 53Q14 37 9 21', '#ff9a32', 'none', 0, 'class="flame"') +
    P('M-5 21L0 39L5 21', '#fff697') +
    P('M-15 22Q-26 -20 0 -43Q26 -20 15 22Z', milk) +
    P('M-13 -25Q-8 -37 0 -43Q8 -37 13 -25Z', '#ff6250') +
    R(-15, 18, 30, 7, '#70a5e0', 3) +
    O(0, -5, 12, '#27518b') +
    dot(0, -5, 8, '#58ddff'),
  1,
  43,
);
function symbol(i) {
  switch (i) {
    case 0:
      return G(0, 0, T(-22, 11, 1, 36, ink) + T(0, 5, 2, 42, ink) + T(23, 11, 3, 35, ink), 1, -8);
    case 1:
      return each(6, (j) => dot(-19 + 19 * (j % 3), -10 + 20 * Math.floor(j / 3), 8, ink));
    case 2:
      return G(
        0,
        0,
        each(9, (j) =>
          R(-25 + (j % 3) * 17, -25 + Math.floor(j / 3) * 17, 15, 15, j === 2 ? milk : ink, 3),
        ),
        1,
        -9,
      );
    case 3:
      return (
        each(3, (j) =>
          R(-25 + j * 18, 22 - [24, 47, 35][j], 14, [24, 47, 35][j], j === 1 ? milk : ink, 4),
        ) + L(-30, 25, 30, 25, ink, 4)
      );
    case 4:
      return P('M-2 -2H-29A27 27 0 0 1-2 -29Z', milk) + P('M3 -2V-29A27 27 0 1 1-24 1H3Z', ink);
    case 5:
      return G(
        0,
        0,
        R(-32, -13, 64, 26, ink, 5) +
          each(7, (j) => L(-24 + j * 8, -12, -24 + j * 8, j % 2 ? -6 : 1, gold, 2.6)),
        1,
        -35,
      );
    case 6:
      return G(
        0,
        0,
        R(-25, -6, 31, 31, ink, 4) +
          P('M10 -28L32 10H-12Z', milk, ink, 3) +
          O(10, 10, 12, gold, 'stroke="' + ink + '" stroke-width="3"'),
        1,
        -8,
      );
  }
}
export function planet(i, x, y, s, uid) {
  const c = worlds[i][2],
    id = uid + 'p' + i;
  return G(
    x,
    y,
    `<defs><radialGradient id="${id}" cx=".32" cy=".22" r=".84"><stop stop-color="white" stop-opacity=".65"/><stop offset=".48" stop-color="${c}" stop-opacity=".05"/><stop offset="1" stop-color="#240c68" stop-opacity=".44"/></radialGradient></defs>` +
      O(0, 0, 61, c, 'opacity=".09"') +
      ring(0, 0, 55, c, 1) +
      O(0, 0, 49, c) +
      O(0, 0, 49, 'url(#' + id + ')') +
      O(-28, -24, 7, '#fff3') +
      O(-37, -12, 3, '#fff4') +
      O(33, 18, 7, '#2a235011') +
      O(21, 33, 4, '#2a235011') +
      (i === 1 || i === 5
        ? G(
            0,
            0,
            P('M-48 -8C-125 14 114 17 48 -8', 'none', c, 6) +
              P('M-48 -8C-125 14 114 17 48 -8', 'none', milk, 1.6),
            1,
            -19,
          )
        : '') +
      symbol(i) +
      G(44, -38, star, 0.68) +
      O(-53, 32, 3, c),
    s,
  );
}
const sun =
  each(12, (i) => G(0, 0, R(-4, -88, 8, 15, '#ffcf53', 4), 1, i * 30)) +
  O(0, 0, 70, '#ffbd3d') +
  O(0, -2, 65, 'url(#sunlight)') +
  G(0, 3, face, 1.6);
export function galaxy(active, phone = false, mini = false) {
  const w = phone ? 420 : 1100,
    h = phone ? 470 : 490,
    pts = phone
      ? [
          [63, 127],
          [210, 55],
          [357, 127],
          [351, 273],
          [284, 396],
          [124, 396],
          [65, 273],
        ]
      : [
          [108, 222],
          [300, 90],
          [550, 71],
          [800, 90],
          [992, 222],
          [789, 384],
          [311, 384],
        ];
  const uid = mini ? 'mini' : 'full',
    cx = w / 2,
    cy = phone ? 227 : 265;
  let orbit = phone
    ? 'M63 127Q93 55 210 55Q327 55 357 127Q399 202 351 273Q347 370 284 396Q210 440 124 396Q60 362 65 273Q20 200 63 127'
    : 'M108 222Q145 105 300 90Q426 55 550 71Q681 55 800 90Q950 110 992 222Q985 345 789 384Q550 432 311 384Q129 351 108 222';
  return (
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="galaxy" aria-label="Map of seven connected math topics"><defs><radialGradient id="sunlight" cx=".4" cy=".25" r=".75"><stop stop-color="#fff8a6"/><stop offset=".74" stop-color="#ffdb54"/><stop offset="1" stop-color="#ff9a36"/></radialGradient></defs>` +
    P(orbit, 'none', '#8ebcff44', 2) +
    P(orbit, 'none', '#b6daff', 2.2, 'stroke-dasharray="2 12" class="drift"') +
    each(7, (i) => {
      const [x, y] = pts[i];
      return P(
        `M${cx} ${cy}Q${(x + cx) / 2 + 38} ${(y + cy) / 2 - 24} ${x} ${y}`,
        'none',
        worlds[i][2],
        active === i ? 4 : 1.6,
        `opacity="${i === active ? 0.95 : 0.24}" stroke-dasharray="5 7" class="drift"`,
      );
    }) +
    G(cx, cy, '<g class="float">' + sun + '</g>', phone ? 0.73 : 0.94) +
    (mini
      ? ''
      : active < 0
        ? G(
            cx + (phone ? 86 : 143),
            cy - 24,
            '<g class="float">' + rocket + '</g>',
            phone ? 0.54 : 0.82,
          )
        : (() => {
            const [x, y] = pts[active],
              angle = Math.atan2(y - cy, x - cx),
              radius = Math.hypot(x - cx, y - cy) - (phone ? 68 : 92);
            return G(
              cx,
              cy,
              `<g style="transform:translateX(${radius}px)" class="launch">` +
                G(0, 0, rocket, phone ? 0.43 : 0.68, 47) +
                '</g>',
              1,
              (angle * 180) / Math.PI,
            );
          })()) +
    each(7, (i) => {
      let [x, y] = pts[i],
        on = i === active,
        c = worlds[i][2],
        s = phone ? 0.74 : mini ? 1.34 : 1;
      return (
        `<g data-world="${i}" tabindex="0" role="button" aria-label="Start ${worlds[i][0]}" class="world ${on ? 'selected' : ''}">` +
        G(
          x,
          y,
          (on ? ring(0, 0, 65 * s, c, 3) : '') +
            `<g class="bob" style="animation-delay:-${i * 0.63}s">${planet(i, 0, 0, s, uid)}</g>`,
        ) +
        (mini
          ? ''
          : T(
              x,
              y + (phone ? 66 : 86),
              worlds[i][0],
              phone ? 16 : 23,
              on ? c : 'var(--white)',
              850,
            )) +
        '</g>'
      );
    }) +
    '</svg>'
  );
}
function grid(x, y, cols, rows, dx, dy, f) {
  return each(rows * cols, (i) =>
    G(x + (i % cols) * dx, y + Math.floor(i / cols) * dy, f(i, i % cols, Math.floor(i / cols))),
  );
}
function tiles(x, y, cols, rows, size, fill) {
  return grid(x, y, cols, rows, size, size, (i, c, r) =>
    pop(
      R(1, 1, size - 2, size - 2, fill(i, c, r), 5, 'stroke="#49627eb0" stroke-width="1.5"'),
      i * 0.55,
    ),
  );
}
function ball(x, y, r = 16) {
  return G(
    x,
    y,
    O(0, 0, 15, '#ff9845', 'stroke="#994722" stroke-width="1.7"') +
      P('M-15 0H15 M0 -15V15 M-10 -11Q-2 0 -10 11 M10 -11Q2 0 10 11', 'none', '#934123', 1.8),
    r / 15,
  );
}
const kite =
  P('M0 30Q18 41 0 53T-2 80', 'none', ink, 2) +
  P('M0 -25L23 -5L0 30L-23 -5Z', rose, ink, 2) +
  P('M0 -25V-5H23Z M0 -5V30L-23 -5Z', gold) +
  P('M0 -25V30 M-23 -5H23', 'none', ink, 1.4) +
  P('M0 49l-8 -6v10L0 49L8 44V54Z', blue);
const crab =
  each(
    2,
    (i) =>
      '<g transform="scale(' +
      (i ? -1 : 1) +
      ' 1)">' +
      each(4, (j) =>
        P(
          'M18 ' + (j * 5 - 8) + ' l' + (17 - j * 2) + ' ' + (j * 6 - 11) + ' l6 9',
          'none',
          '#ce4934',
          4,
        ),
      ) +
      L(20, -8, 32, -25, '#ce4934', 4) +
      P('M32 -20Q13 -25 26 -43L32 -31L42 -41Q53 -22 32 -20Z', '#f46241') +
      '</g>',
  ) +
  R(-26, -14, 52, 32, '#ff7757', 16) +
  G(0, -2, face, 0.56);
const corn =
  P('M-11 -14Q-8 -32 5 -23 Q17 -18 9 18L0 24Q-15 17 -11 -14Z', gold, '#c78014', 1.8) +
  grid(-6, -14, 3, 5, 6, 7, () => O(0, 0, 2.5, '#ffe59d')) +
  P('M0 28Q-16 19 -16 -3Q-3 2 0 16Q7 1 17 -3Q14 17 0 28Z', '#29ac7e');
const shirt = (c) =>
  P('M-9 -17Q0 -7 9 -17L23 -11L17 0L12 -3V18H-12V-3L-17 0L-23 -11Z', c, ink, 1.7);
const checkMark = (x, y) => G(x, y, O(0, 0, 17, teal) + P('M-8 0L-2 6L9 -7', 'none', milk, 4));
const clip = P(
  'M-7 6V-8Q-7 -17 0 -17Q7 -17 7 -8V10Q7 18 1 18Q-4 18 -4 10V-6Q-4 -10 0 -10Q3 -10 3 -6V8',
  'none',
  blue,
  3.2,
);
function axis(x, y, w, parts, labels, highlight = -1) {
  return (
    L(x, y, x + w, y) +
    each(parts + 1, (i) => {
      let u = x + (i * w) / parts;
      return (
        L(u, y - 9, u, y + 10) +
        T(u, y + 42, labels[i] ?? '', 23) +
        (highlight === i ? pop(O(u, y, 10, rose) + ring(u, y, 15, ink, 2)) : '')
      );
    })
  );
}
function place(n, k) {
  let a = [384, 147, 475][n - 1],
    b = [0, 212, 134][n - 1],
    res = n === 2 ? 359 : 341;
  if (n === 1 && k > 0) {
    let big = k === 3,
      x = 70 + 520 * (big ? 0.84 : 0.4);
    return (
      T(330, 48, big ? 'Zoom out to hundreds' : 'Zoom in to tens', 28) +
      axis(
        70,
        184,
        520,
        10,
        big
          ? [300, '', '', '', '', 350, '', '', '', '', 400]
          : [380, '', '', '', '', 385, '', '', '', '', 390],
      ) +
      pop(O(x, 184, 10, blue) + L(x, 170, x, 120, blue, 3) + T(x, 105, 384, 34, ink)) +
      trace('M' + x + ' 169 Q' + (big ? 545 : 164) + ' 60 ' + (big ? 590 : 70) + ' 169', teal, 5) +
      (k > 1 ? L(330, 144, 330, 178, rose, 3) : '')
    );
  }
  const digit = (a, i) => String(a)[i];
  return (
    each(3, (i) => {
      const x = 158 + i * 168,
        col = [sky, '#ffdb80', '#86e7cb'][i];
      return (
        R(x - 75, 10, 150, 266, col, 16) +
        T(x, 45, ['Hundreds', 'Tens', 'Ones'][i], 23) +
        T(x, n === 1 ? 150 : 104, digit(a, i), 53) +
        (n === 1
          ? T(x, 229, +digit(a, i) * 10 ** (2 - i), 32)
          : T(x, 168, digit(b, i), 47) +
            L(x - 60, 185, x + 60, 185, ink, 3) +
            (k >= 3 - i ? pop(T(x, 246, digit(res, i), 54)) : T(x, 244, '?', 39, '#556681')))
      );
    }) + (n > 1 ? T(50, 162, n === 2 ? '+' : '−', 50) : '')
  );
}
function groups(n, k) {
  switch (n) {
    case 4:
      return each(3, (i) =>
        G(
          130 + i * 200,
          130,
          R(-85, -80, 170, 166, ['#e0f1ff', '#f1e9ff', '#ffedcf'][i], 24) +
            pop(G(-33, -20, kite, 1.08, -12) + G(33, -20, kite, 1.08, 12), i * 2) +
            (k ? T(0, 130, k === 1 ? (i + 1) * 2 : '2', 34) : ''),
        ),
      );
    case 5:
      return grid(124, 81, 3, 2, 206, 132, (i) =>
        pop(
          G(0, 0, crab, 1.16) + (k > 1 || (k === 1 && i < 3) ? T(0, 61, (i + 1) * 10, 27) : ''),
          i * 2,
        ),
      );
    case 6:
      return (
        grid(242, 35, 3, 6, 88, 43, (i, c, r) =>
          pop(
            O(0, 0, 20, k && c === 2 ? mint : '#f8ba59') +
              ring(0, 0, 16, '#fff7', 2) +
              each(4, (j) => O((j % 2) * 11 - 5, Math.floor(j / 2) * 11 - 5, 2.2, '#a45b30')),
            r + c * 0.3,
          ),
        ) +
        (k
          ? T(149, 148, '12', 35) +
            L(181, 15, 181, 270, ink, 3) +
            (k > 1 ? T(488, 148, '+ 6', 31) : '')
          : '')
      );
    case 7:
      return (
        grid(186, 37, 7, 6, 48, 43, (i, c, r) =>
          pop(dot(0, 0, 16, k === 0 ? blue : (k === 1 ? c >= 5 : r >= 3) ? rose : blue), i * 0.26),
        ) +
        (k === 1
          ? trace('M402 11V275', ink, 3) + T(85, 145, 30, 35) + T(572, 145, 12, 35)
          : k > 1
            ? trace('M145 145H515', ink, 3) + T(97, 92, 21, 33) + T(97, 212, 21, 33)
            : '')
      );
    case 8:
      return (
        each(6, (i) => {
          return G(
            330,
            143,
            `<g class="${k === 2 ? 'rotateArray' : ''}" style="transform:rotate(${k >= 2 ? 90 : 0}deg)">` +
              G(((i % 3) - 1) * 83, (Math.floor(i / 3) - 0.5) * 84, corn, 1.25, k >= 2 ? -90 : 0) +
              '</g>',
          );
        }) +
        each(k >= 2 ? 3 : 2, (i) =>
          R(
            k >= 2 ? 244 : 202,
            k >= 2 ? 19 + i * 83 : 59 + i * 84,
            k >= 2 ? 172 : 256,
            80,
            'none',
            18,
            'stroke="#38537d" stroke-width="2.5" stroke-dasharray="6 5"',
          ),
        )
      );
    case 9:
      return each(4, (i) =>
        G(
          117 + 142 * i,
          0,
          each(20, (j) =>
            pop(
              R(-55, 238 - 10 * j, 110, 9, j < 10 ? blue : violet, 2) +
                R(-39, 240 - 10 * j, 88, 4, milk, 1),
              j * 0.46 + i,
            ),
          ) + (k ? T(0, 279, k === 1 ? '2 tens' : (i + 1) * 20, 23) : ''),
        ),
      );
    case 10:
      return (
        each(2, (j) =>
          G(
            180 + j * 300,
            145,
            O(0, 0, 117, '#bdd7f0') + O(0, 0, 106, milk) + ring(0, 0, 86, pale),
          ),
        ) +
        each(8, (i) => {
          let a = i % 2,
            b = Math.floor(i / 2),
            x = 180 + a * 300 + ((b % 2) - 0.5) * 61,
            y = 145 + (Math.floor(b / 2) - 0.5) * 56;
          const slice =
            P('M-24 18L-15 -20L24 5L23 20Z', '#ffdb81', '#c99424', 2) +
            O(-9, 5, 4, gold) +
            O(10, 12, 3, gold);
          return G(
            k ? x : 124 + i * 59,
            k ? y : 143,
            k === 1
              ? `<g class="share" style="--dx:${124 + i * 59 - x}px;--dy:${143 - y}px;animation-delay:${i * 0.41}s">${slice}</g>`
              : slice,
          );
        }) +
        (k >= 2 ? T(180, 283, '4 slices', 23) + T(480, 283, '4 slices', 23) : '')
      );
    case 11:
      return (
        grid(257, 45, 3, 4, 73, 66, (i, c, r) =>
          pop(
            O(0, 0, 26, '#e19153') + ring(0, 0, 21, '#914624', 2) + T(0, 8, '1¢', 23, '#6a351d'),
            i,
          ),
        ) +
        (k > 1
          ? each(4, (i) =>
              R(218, 14 + i * 66, 224, 62, 'none', 22, 'stroke="' + teal + '" stroke-width="3"'),
            )
          : '') +
        (k === 3 ? T(126, 147, '4 rows', 26) : '')
      );
    case 12:
      return each(3, (i) =>
        G(
          130 + i * 200,
          140,
          R(-83, -105, 166, 210, '#c8d7f4', 34) +
            P('M-38 -105Q0 -158 38 -105', 'none', ink, 6) +
            (k < 2
              ? T(0, 18, '?', 54)
              : grid(-49, -68, 2, 4, 98, 46, (j) => pop(ball(0, 0, 19), i * 3 + j * 0.85))) +
            (k >= 2 ? T(0, 137, (i + 1) * 8, 26) : ''),
        ),
      );
    case 13:
      return (
        each(k === 0 ? 6 : k === 1 ? 3 : k === 2 ? 9 : 12, (i) =>
          G(
            54 + i * 50,
            131,
            pop(
              (i % 3 === 2 ? dot(0, 0, 21, violet) + O(0, 0, 6, ink) : G(0, 0, clip, 1.52, 12)) +
                (k ? T(0, 72, i + 1, 24, i % 3 === 2 ? '#613aba' : ink) : ''),
              i,
            ),
          ),
        ) + each([2, 1, 3, 4][k], (i) => trace('M' + (36 + i * 150) + ' 79h135', teal, 4))
      );
  }
}
function area(n, k) {
  if (n === 14)
    return (
      R(114, 28, 432, 232, '#5b489c', 6) +
      each(
        14,
        (i) =>
          L(98, 40 + 16 * i, 115, 40 + 16 * i, violet) +
          L(546, 40 + 16 * i, 562, 40 + 16 * i, violet),
      ) +
      (k
        ? tiles(130, 44, 4, 2, 100, (i, c, r) =>
            k === 1 && r ? '#7467b0' : (c + r) % 2 ? '#9edff4' : '#bbe9df',
          )
        : each(4, (i) =>
            G(
              184 + 98 * i,
              144,
              P('M0 -76L43 0L0 76L-43 0Z', rose) + P('M0 -33L19 0L0 33L-19 0Z', gold),
            ),
          ))
    );
  if (n === 15)
    return (
      tiles(150, 41, 5, 3, 72, (i, c, r) =>
        (k === 1 && !r) || (k === 2 && !c) || k === 3 ? mint : '#c3eddc',
      ) +
      (k < 3
        ? P(
            'M278 160Q230 112 295 126T404 99Q480 104 435 159Q512 246 398 216Q338 267 321 202Q224 244 278 160Z',
            '#8461d3',
          ) + O(466, 119, 10, violet)
        : '') +
      (k ? T(330, 32, '5', 26) : '') +
      (k > 1 ? T(118, 161, '3', 28) : '')
    );
  if (n === 16)
    return (
      tiles(210, 23, 3, 2, 80, () => sky) +
      tiles(210, k === 0 ? 201 : 183, 3, 1, 80, () => gold) +
      T(118, 111, k ? '6 sq ft' : '2 ft', 26) +
      T(118, 243, k > 1 ? '3 sq ft' : '1 ft', 26) +
      T(330, 21, '3 ft', 21) +
      (k === 3 ? pop(T(539, 152, '9 sq ft', 30)) : '')
    );
  if (n === 17)
    return each(5, (r) =>
      G(
        330,
        38 + r * 52,
        R(-229, 20, 458, 6, '#ba7a47', 3) +
          each(8, (c) =>
            pop(
              G(
                -189 + 54 * c,
                0,
                O(0, 0, 19, milk, 'stroke="#91abcd" stroke-width="1.5"') +
                  P('M-11 -15Q3 0 -11 15 M11 -15Q-3 0 11 15', 'none', '#de5263', 2),
              ),
              r * 1.45 + c * 0.32,
            ),
          ) +
          T(-268, 7, r + 1, 22) +
          (k === 1 || k === 3 ? T(269, 8, k === 1 ? (r + 1) * 8 : 8, 22) : ''),
      ),
    );
  if (n === 18)
    return (
      R(40, 60, 176, 184, '#c6e6fc', 24) +
      G(128, 113, shirt('#439bdf'), 1.7) +
      T(128, 195, 438, 45) +
      T(128, 227, 'in stock', 20) +
      (k > 1 ? pop(T(253, 161, '+', 42)) : '') +
      grid(299, 63, 8, 4, 42, 49, (i, c, r) =>
        pop(G(0, 0, shirt([mint, '#a6b3c3', '#ff9953', violet][r]), 0.79), r * 2 + c * 0.25),
      ) +
      (k ? T(449, 267, '32 delivered', 25) : '')
    );
  const pts = [1, 3, 5, 4];
  return (
    each(4, (i) =>
      G(
        152,
        40 + 54 * i,
        T(-60, 8, ['Abu', 'Ode', 'Gil', 'Max'][i], 24) +
          (k > 1 ? R(0, -19, 420, 38, '#deebfa', 4) : '') +
          each(pts[i], (j) =>
            G(
              42 + 84 * j,
              0,
              (k === 2
                ? '<g class="shrink" style="animation-delay:' +
                  j * 0.38 +
                  's">' +
                  ball(0, 0, 19) +
                  '</g>'
                : '') +
                pop(
                  k < 2
                    ? ball(0, 0, 19)
                    : R(
                        -42,
                        -19,
                        84,
                        38,
                        i === 2 ? blue : i === 3 ? mint : '#9dbee1',
                        1,
                        'stroke="white"',
                      ),
                  k === 1 && i === 2 ? j * 2 : k === 2 ? j * 3.62 + 4 : j * 0.55,
                  k < 2 ? 'pop' : 'grow',
                ),
            ),
          ) +
          (k === 1 && i === 2
            ? each(5, (j) => T(42 + 84 * j, 8, (j + 1) * 2, 19, ink))
            : k >= 3
              ? T(453, 8, pts[i] * 2, 23)
              : ''),
      ),
    ) +
    (k < 2
      ? ball(230, 260, 16) + T(363, 268, 'means 2 points', 23)
      : axis(152, 234, 420, 5, [0, 2, 4, 6, 8, 10]))
  );
}
function fractions(n, k) {
  if (n === 20)
    return each(2, (j) =>
      G(
        183 + j * 294,
        131,
        each(3, (i) => {
          let x = j === 1 && i > 0 ? [-117, -6, 45][i] : -117 + i * 78,
            w = j === 1 ? [111, 51, 72][i] : 78;
          return R(
            x,
            -74,
            w,
            148,
            j === 0 && k >= 2 && i < (k === 3 ? 2 : 1) ? violet : milk,
            2,
            'stroke="' + ink + '" stroke-width="3"',
          );
        }) +
          (k ? T(0, 120, j ? 'Unequal' : 'Equal', 26, j ? '#b03253' : teal) : '') +
          (k && j === 0 ? checkMark(110, -71) : ''),
      ),
    );
  if (n === 21) {
    const m = [0, 1, 3, 4][k];
    return (
      R(90, 56, 480, 78, milk, 3) +
      each(
        k ? 4 : 1,
        (i) =>
          R(
            90 + 120 * i,
            56,
            k ? 120 : 480,
            78,
            i < m ? violet : pale,
            2,
            'stroke="' + ink + '" stroke-width="2"',
          ) + (k ? T(150 + 120 * i, 105, '1/4', 24, i < m ? milk : ink) : ''),
      ) +
      axis(90, 187, 480, k ? 4 : 1, k ? ['0', '1/4', '2/4', '3/4', '1'] : [0, 1], m) +
      each(m, (i) => trace(`M${90 + i * 120} 174 q60 -52 120 0`, teal, 4))
    );
  }
  if (n === 22)
    return each(2, (j) =>
      G(
        181 + 298 * j,
        111,
        O(0, 0, 88, milk) +
          (!j || k ? pop(P('M0 -88A88 88 0 0 0 0 88Z', j ? mint : violet)) : '') +
          ring(0, 0, 88, ink, 3) +
          L(0, -88, 0, 88) +
          (j && k ? L(-88, 0, 88, 0) : '') +
          (k === 3
            ? axis(
                -104,
                122,
                208,
                j ? 4 : 2,
                j ? ['0', '', '2/4', '', '1'] : ['0', '1/2', '1'],
                j ? 2 : 1,
              )
            : T(0, 138, j ? (k ? '2/4' : '?') : '1/2', 32)),
      ),
    );
  if (n === 23)
    return (
      R(108, 24, 444, 246, '#485a79', 26) +
      R(122, 38, 416, 218, '#ffcd78', 13) +
      R(122, 38, 208, 218, '#79d398', 8) +
      grid(144, 55, 6, 6, 32, 36, (i) =>
        G(0, 0, P('M0 0Q-17 0 -8 -13Q0 -12 0 0M0 0Q16 3 12 -11Q1 -13 0 0', teal), 0.77, i * 70),
      ) +
      L(330, 38, 330, 256, ink, 4) +
      (k ? trace('M122 147H538', ink, 4) : '') +
      (k === 3 ? trace('M226 38V256 M434 38V256', ink, 4) : '') +
      (k === 2 ? checkMark(226, 91) + checkMark(226, 201) : '')
    );
  if (n === 24)
    return (
      each(2, (j) =>
        G(
          99 + j * 270,
          30,
          R(0, 0, 192, 192, milk, 0) +
            (k ? pop(R(0, 0, 96, k === 1 ? (j ? 192 : 96) : j ? 96 : 192, violet, 0)) : '') +
            R(0, 0, 192, 192, 'none', 0, 'stroke="' + ink + '" stroke-width="3"') +
            L(96, 0, 96, 192, ink, 3) +
            (k < 2 || j ? L(0, 96, 192, 96, ink, 3) : '') +
            (k ? T(96, 237, k === 1 ? (j ? '2/4' : '1/4') : j ? '1/4' : '1/2', 30) : ''),
        ),
      ) + (k === 3 ? T(330, 142, '>', 48) : '')
    );
  let rev = k === 3;
  return (
    each(2, (j) => {
      let isI = rev ? !j : !!j,
        count = isI ? 5 : 4;
      return G(
        197 + 266 * j,
        16,
        R(-70, 0, 140, 196, milk, 10) +
          each(
            6,
            (i) =>
              R(
                -68,
                162 - i * 32,
                136,
                32,
                k && i < count ? (isI ? '#8142bd' : '#a055bf') : '#ece9f7',
                1,
                'class="rise" style="animation-delay:' + i * 0.13 + 's"',
              ) + L(-68, 162 - i * 32, -42, 162 - i * 32, ink, 2),
          ) +
          R(-71, 0, 142, 197, 'none', 11, 'stroke="' + ink + '" stroke-width="4"') +
          T(0, 245, (isI ? 'Imani' : 'Dario') + (k ? '  ' + count + '/6' : ''), 25),
      );
    }) + (k >= 2 ? pop(T(330, 135, rev ? '>' : '<', 58)) : '')
  );
}
function measure(n, k) {
  if (n === 26) {
    if (k < 2)
      return (
        each(5, (i) => {
          let len = [4, 3, 5, 4, 5][i];
          return G(
            98,
            30 + i * 40,
            P('M0 0 Q' + len * 40 + ' 12 ' + len * 80 + ' 0', 'none', '#26ab70', 18) +
              each(len * 2, (j) => O(20 + j * 40, 4, 6, '#73d878')) +
              (k ? T(453, 8, len + ' in', 22) : ''),
          );
        }) +
        R(78, 222, 520, 66, '#ffdc85', 7) +
        axis(98, 234, 480, 6, [0, 1, 2, 3, 4, 5, 6])
      );
    return (
      axis(100, 208, 460, 4, [2, 3, 4, 5, 6]) +
      each(5, (i) =>
        G(
          100 + [2, 1, 3, 2, 3][i] * 115,
          i < 3 ? 173 : 126,
          pop(P('M-13 -13L13 13M13 -13L-13 13', 'none', i === 1 ? violet : teal, 8), i * 2),
        ),
      ) +
      T(330, 50, 'Green bean lengths (inches)', 26)
    );
  }
  if (n === 27)
    return (
      G(
        330,
        145,
        ring(0, 0, 135, ink, 4) +
          O(0, 0, 131, milk) +
          each(60, (i) =>
            G(
              0,
              0,
              L(0, -128, 0, i % 5 ? -122 : -116, i === 32 ? rose : ink, i % 5 ? 1.5 : 3),
              1,
              i * 6,
            ),
          ) +
          each(12, (i) => G(0, 0, G(0, -98, T(0, 8, i || 12, 23), 1, -i * 30), 1, i * 30)) +
          G(0, 0, L(0, 0, 0, -70, ink, 10), 1, 256) +
          (k === 0
            ? G(0, 0, L(0, 0, 0, -117, '#b3bfce', 6), 1, 192)
            : trace(
                'M0 -134A134 134 0 ' +
                  (k >= 2 ? '1' : '0') +
                  ' 1 ' +
                  (k >= 2 ? '-27.86 131.07' : '0 134'),
                rose,
                6,
              ) + G(0, 0, L(0, 0, 0, -116, blue, 7), 1, k === 1 ? 180 : 192)) +
          O(0, 0, 8, rose),
      ) + (k === 3 ? T(565, 162, '8:32', 44) : '')
    );
  if (n === 28)
    return (
      (k === 0 ? G(129, 129, symbol(5), 2.2) : '') +
      G(
        k ? 173 : 338,
        145,
        R(-54, -62, 108, 124, '#c4eafa', 6) +
          R(-50, -38, 100, 96, sky, 4) +
          P('M-54 -62V62H54V-62 M54 -40Q121 -44 54 34', 'none', ink, 5) +
          L(-54, -38, -32, -38) +
          T(0, 22, '1 L', 27),
        0.92,
        k === 2 ? 38 : 0,
      ) +
      (k > 0
        ? G(
            474,
            136,
            R(-98, -99, 196, 200, pale, 14) +
              (k >= 2
                ? each(3, (i) =>
                    pop(
                      R(-95, 36 - i * 64, 190, 64, sky, 3, 'stroke="#fff" stroke-width="1"') +
                        T(0, 78 - i * 64, i + 1 + ' L', 23),
                      i * 5,
                      'rise',
                    ),
                  )
                : '') +
              P('M-98 -100V103H98V-100', 'none', ink, 6) +
              T(0, 139, 'Bucket', 22),
          )
        : '')
    );
  if (n === 29) {
    let tilt = k < 2 ? 22 : 0;
    return (
      P('M300 251L330 113L360 251Z', blue) +
      R(252, 248, 156, 19, ink) +
      L(136, 128 + tilt, 524, 128 - tilt, ink, 8) +
      O(330, 128, 11, gold) +
      each(2, (i) =>
        G(
          i ? 524 : 136,
          (i ? -tilt : tilt) + 128,
          P('M-99 0Q0 62 99 0Z', '#4378b7') +
            (i
              ? grid(-72, -40, 6, 2, 29, 25, (j) =>
                  j < [1, 4, 12, 12][k] ? pop(G(0, 0, clip, 0.64, 38), j * 0.9) : '',
                )
              : ring(-35, -30, 28, ink, 5) +
                ring(35, -30, 28, ink, 5) +
                P('M-7 -33Q0 -40 7 -33 M-64 -36L-82 -46M64 -36L82 -46', 'none', ink, 5)) +
            T(0, 74, i ? ['1 clip', '4 clips', '12 clips', 'About 12 g'][k] : 'Glasses', 23),
        ),
      ) +
      (k >= 2 ? checkMark(330, 83) : '')
    );
  }
}
function shapes(n, k) {
  if (n === 30)
    return each(3, (i) => {
      let d = ['M-77 61L0 -72L77 61Z', 'M-73 -48H73V48H-73Z', 'M-80 0L0 -63L80 0L0 63Z'][i];
      return G(
        122 + i * 208,
        143,
        P(d, [sky, '#aaa1ff', '#83dfce'][i], ink, 3) +
          ((!i && k) || (i && k >= 2)
            ? trace(d, teal, 7) + T(0, 111, (i ? '4' : '3') + ' sides', 25)
            : '') +
          (k === 3 ? T(0, 7, ['Triangle', 'Rectangle', 'Rhombus'][i], 20) : ''),
      );
    });
  if (n === 31) {
    const rh = 'M-99 0L0 -65L99 0L0 65Z';
    return (
      G(
        k === 3 ? 112 : 173,
        130,
        P(rh, sky, ink, 3) +
          (k
            ? trace(rh, blue, 6) +
              each(4, (i) =>
                G(i < 2 ? -49 : 49, i % 2 ? -32 : 32, L(0, -8, 0, 8), 1, [33, -33, -33, 33][i]),
              )
            : '') +
          T(0, 119, 'Rhombus', 23),
        k === 3 ? 0.86 : 1,
      ) +
      G(
        k === 3 ? 548 : 487,
        130,
        R(-94, -62, 188, 124, '#b3efd8', 0, 'stroke="' + ink + '" stroke-width="3"') +
          (k > 1 ? corners(94, 62) : '') +
          T(0, 119, 'Rectangle', 23),
        k === 3 ? 0.86 : 1,
      ) +
      (k === 3
        ? pop(
            G(
              330,
              130,
              R(-62, -62, 124, 124, '#ffdf83', 0, 'stroke="' + ink + '" stroke-width="3"') +
                corners(62, 62) +
                T(0, 104, 'Square', 23),
            ),
          )
        : '')
    );
  }
  if (n === 32)
    return G(
      330,
      144,
      R(-153, -102, 306, 204, '#4db689', 0) +
        each(6, (i) => R(-153 + 51 * i, -102, 51, 204, i % 2 ? '#ffffff11' : '#ffffff22', 0)) +
        ring(0, 0, 34, milk) +
        L(0, -102, 0, 102, milk, 3) +
        P('M-153 -48H-107V48H-153 M153 -48H107V48H153', 'none', milk, 3) +
        R(-153, -102, 306, 204, 'none', 0, 'stroke="' + ink + '" stroke-width="3"') +
        T(0, -115, '60 yards', 23) +
        T(0, 134, '60 yards', 23) +
        T(-221, 7, '40 yards', 22) +
        T(221, 7, '40 yards', 22) +
        (k ? trace('M-153 -102H153V102' + (k > 1 ? 'H-153V-102' : ''), gold, 9) : '') +
        (k === 3
          ? grid(-153, -102, 6, 4, 51, 51, (i) =>
              pop(R(0, 0, 51, 51, '#ffffff44', 0, 'stroke="#fff" stroke-width="2"'), i * 0.45),
            )
          : ''),
    );
  return (
    each(2, (i) =>
      G(
        85 + i * 290,
        45,
        R(0, 0, 200, 200, milk, 1) +
          ((!i && k) || (i && k > 1)
            ? pop(P(i ? 'M0 0H200L0 200Z' : 'M0 0H100V200H0Z', i ? blue : mint)) +
              trace(i ? 'M0 200L200 0' : 'M100 0V200', ink, 3)
            : '') +
          R(0, 0, 200, 200, 'none', 1, 'stroke="' + ink + '" stroke-width="3"') +
          (k === 3 ? T(100, 237, '1/2', 27) : ''),
      ),
    ) + (k === 3 ? T(330, 156, '=', 43) : '')
  );
}
function corners(w, h) {
  return each(4, (i) =>
    G(
      i < 2 ? -w : w,
      i % 2 ? h : -h,
      R(
        i < 2 ? 0 : -17,
        i % 2 ? -17 : 0,
        17,
        17,
        'none',
        0,
        'stroke="' + teal + '" stroke-width="3"',
      ),
    ),
  );
}
export function draw(n, k) {
  let content = (
    n <= 3
      ? place
      : n <= 13
        ? groups
        : n <= 19
          ? area
          : n <= 25
            ? fractions
            : n <= 29
              ? measure
              : shapes
  )(n, k);
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 294" class="diagram" aria-hidden="true">' +
    content +
    '</svg>'
  );
}
