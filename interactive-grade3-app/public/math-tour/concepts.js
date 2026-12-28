import { head } from './pip.js';

// The tour's six stops follow the portal. Each scene references an existing recording
// and its exact caption cues. sLL-SS identifies the lesson and session in books.js
// and curriculum.js (0 = book model, 1 = Pip's practice example).
export const units = [
  [
    1,
    3,
    'Three-digit numbers',
    '384',
    [
      ['overview', 1, 'What gives a digit its value?', place],
      ['s01-01', 0, 'Find the neighboring tens', neighbors],
      ['s02-01', 0, 'Put matching places together', columns],
      ['s03-01', 0, 'Take away matching places', columns],
    ],
  ],
  [
    4,
    13,
    'Multiplication and division',
    '×',
    [
      ['overview', 2, 'Why make equal groups?', groups],
      ['s04-01', 0, 'Find the total', flowers],
      ['s10-01', 1, 'Share the total fairly', plates],
      ['s11-01', 0, 'One picture, two facts', pennies],
    ],
  ],
  [
    14,
    19,
    'Area, word problems and graphs',
    '▦',
    [
      ['overview', 3, 'How much space is covered?', rug],
      ['s15-02', 0, 'Each row covers the same space', rug],
      ['s18-02', 0, 'Which step comes first?', cans],
      ['s19-01', 1, 'Use the key to count votes', votes],
    ],
  ],
  [
    20,
    26,
    'Fractions and line plots',
    '½',
    [
      ['overview', 5, 'What if we need part of a whole?', parts],
      ['s21-01', 0, 'A fraction is a distance, too', hops],
      ['s26-02', 0, 'Find fourths on a ruler', ruler],
      ['s26-01', 0, 'One mark for each measurement', beans],
    ],
  ],
  [
    27,
    29,
    'Time, volume and mass',
    '◷',
    [
      ['overview', 6, 'Which unit fits the question?', tools],
      ['s27-05', 0, 'How much time passed?', clock],
      ['s28-02', 0, 'How much water will fit?', tank],
      ['s29-02', 0, 'How heavy is the watermelon?', scale],
    ],
  ],
  [
    30,
    33,
    'Shapes, perimeter and area',
    '△',
    [
      ['overview', 7, 'Around the edge or inside?', boundary],
      ['lesson-31', 4, 'Where does a square belong?', families],
      ['lesson-32', 4, 'Same tiles, different boundary', tiles],
      ['s33-01', 0, 'Two ways to make halves', halves],
    ],
  ],
];

// One timeline drives playback, seeking and hands-on exploration. Coordinates are
// in the existing player's 640 x 310 drawing space. Time is measured in spoken steps.
const ink = 'var(--ink)',
  blue = '#2475cc',
  mint = '#0d9488',
  gold = '#ffb531',
  coral = '#e65949',
  plum = '#8453bd';
const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => clamp(v) ** 2 * (3 - 2 * clamp(v));
const mix = (a, b, p) => a + (b - a) * p;
const group = (x, y, body, s = 1, r = 0) =>
  '<g transform="translate(' +
  x +
  ' ' +
  y +
  ') rotate(' +
  r +
  ') scale(' +
  s +
  ')">' +
  body +
  '</g>';
const fade = (v, body) => '<g opacity="' + clamp(v) + '">' + body + '</g>';
const box = (x, y, w, h, color, r = 10, stroke = 'none', sw = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${stroke}" stroke-width="${sw}"/>`;
const dot = (x, y, r, c, edge = 'none', w = 2) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
const line = (d, c = ink, w = 4, fill = 'none', p = 1) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" pathLength="1" stroke-dasharray="${clamp(p)} 1"/>`;
const label = (x, y, v, size = 25, color = ink) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="var(--heading)">${v}</text>`;
const pip = (x, y, s = 0.42) => group(x - 80 * s, y - 63 * s, head, s);
const tint = (x, y, w, h, c) => box(x, y, w, h, c + '18', 17, c, 2);
const cross = (x, y, c) => group(x, y, line('M-11 -11L11 11M-11 11L11 -11', c, 7));
const palette = [blue, mint, plum];
const names = ['Hundreds', 'Tens', 'Ones'];
function place(t) {
  const art = list(3, (j) => {
    const x = 125 + j * 195,
      c = palette[j],
      n = [3, 8, 4][j];
    const blocks =
      j === 0
        ? list(3, (i) =>
            group(
              -68 + i * 16,
              85 - i * 12,
              box(0, 0, 104, 104, c, 3, '#fff', 2) +
                list(9, (k) =>
                  line(`M0 ${(k + 1) * 10.4}h104M${(k + 1) * 10.4} 0v104`, '#ffffff99', 1),
                ),
            ),
          )
        : j === 1
          ? list(8, (i) =>
              group(
                -70 + i * 18,
                77,
                box(0, 0, 10.4, 104, mint, 2) +
                  list(9, (k) => line('M0 ' + (k + 1) * 10.4 + 'h10.4', '#ffffffbb', 1.5)),
              ),
            )
          : list(4, (i) => box(-32 + i * 18, 123, 10.4, 10.4, c, 1));
    return group(
      x,
      0,
      tint(-90, 12, 180, 278, c) +
        label(0, 46, names[j], 24) +
        fade(0.6 + 0.4 * ease((t - 0.18 * j) * 2.8), blocks) +
        group(
          0,
          254,
          label(0, 11, n, 42),
          1 + (j === 1 ? 0.32 * Math.sin(Math.PI * clamp(t - 1)) : 0),
        ) +
        fade(ease((t - 2) * 3), label(0, 220, [300, 80, 4][j], 20)),
    );
  });
  return [art, t < 1 ? '384' : t < 2 ? '8 tens = 80' : '384 = 300 + 80 + 4'];
}
function neighbors(t) {
  const p = ease((t - 1.3) * 1.6),
    x = 70 + 200 * p;
  return [
    list(3, (i) => label(264 + i * 56, 49, '384'[i], 46)) +
      box(299, 10, 42, 52, '#20ba9644', 9, mint) +
      line('M70 205H570') +
      list(11, (i) => line('M' + (70 + 50 * i) + ' 191v28', ink, i % 5 ? 3 : 6)) +
      list(4, (i) => line(`M${70 + i * 50} 190q25 -63 50 0`, mint, 5, 'none', 4 * p - i)) +
      pip(x, 127) +
      dot(x, 205, 9, coral) +
      label(70, 258, 380, 31) +
      label(570, 258, 390, 31) +
      fade(p, label(270, 258, 384, 31, blue)),
    t < 1 ? 'Which two tens?' : t < 2 ? '380 + 4 ones' : '380 < 384 < 390',
  ];
}
function columns(t, f) {
  const plus = f.narration === 's02-01',
    a = plus ? '147' : '475',
    b = plus ? '212' : '134',
    z = plus ? '359' : '341';
  const op = plus ? '+' : '−';
  let pic = label(43, 163, op, 41) + line('M68 190H584', ink, 4);
  pic += list(3, (j) => {
    const x = 146 + j * 176,
      progress = ease((t - 1) * 3 - (2 - j) * 0.72);
    return group(
      x,
      0,
      tint(-82, 14, 164, 268, palette[j]) +
        label(0, 48, names[j], 24) +
        label(0, 108, a[j], 48) +
        label(0, 168, b[j], 48) +
        fade(progress, label(0, 245, z[j], 49)) +
        fade(ease((t - 2) * 3), label(0, 274, z[j] * 10 ** (2 - j), 21)),
    );
  });
  return [
    pic,
    t < 1
      ? a + ' ' + op + ' ' + b + ' = ?'
      : t < 2
        ? 'Ones, then tens, then hundreds'
        : plus
          ? '300 + 50 + 9 = 359 songs'
          : '300 + 40 + 1 = 341 beads',
  ];
}
function groups(t) {
  let pic = list(3, (j) => tint(38 + j * 192, 60, 180, 186, palette[j]));
  pic += list(12, (i) => {
    const j = i % 3,
      k = Math.floor(i / 3),
      p = ease(2.3 * t - i * 0.08 + 0.1);
    const x = mix(67 + i * 46, 97 + j * 192 + (k % 2) * 62, p),
      y = mix(31, 120 + Math.floor(k / 2) * 65, p);
    return group(x, y, dot(0, 0, 24, palette[j]) + line('M-9 -4q8 -10 16 -6', '#ffffff99', 4));
  });
  pic += list(3, (i) => fade(ease((t - 0.7 - i * 0.16) * 4), label(128 + i * 192, 283, 4, 32)));
  return [pic, t < 1 ? '3 equal groups' : t < 2 ? '3 × 4 = 12' : '12 ÷ 3 = 4 in each group'];
}
function flowers(t) {
  const flower =
    list(6, (i) => group(0, 0, dot(0, -13, 10, '#fff2aa', '#c27818', 1.5), 1, i * 60)) +
    dot(0, 0, 9, gold, '#ae5b0b');
  return [
    list(3, (j) =>
      group(
        124 + j * 196,
        0,
        tint(-89, 32, 178, 198, palette[j]) +
          list(4, (k) =>
            group(
              -36 + 72 * (k % 2),
              92 + 75 * Math.floor(k / 2),
              flower,
              0.6 +
                0.4 * ease(t * 3 - j * 0.55 - k * 0.16) +
                0.3 * Math.sin(Math.PI * clamp((t - 1) * 4 - k * 0.79)),
            ),
          ) +
          fade(ease((t - 1) * 2), label(0, 276, 4, 36)),
      ),
    ) + fade(ease((t - 2) * 4), label(222, 276, '+', 32) + label(418, 276, '+', 32)),
    t < 1
      ? 'How many flowers?'
      : t < 2
        ? '4 in each group'
        : t < 2.55
          ? '4 + 4 + 4 = 12'
          : '3 × 4 = 12 flowers',
  ];
}
function plates(t) {
  const slice =
    line('M-19 -9Q0 26 19 -9Q0 37 -19 -9Z', '#699135', 3, '#cae777') +
    line('M-19 -9Q0 26 19 -9Z', '#95b43c', 2, '#fff8bd') +
    dot(0, -4, 2, '#844b33');
  const art =
    list(3, (j) =>
      group(
        120 + 200 * j,
        178,
        dot(0, 0, 86, '#e0f3ff', blue, 3) +
          dot(0, 0, 69, 'white', '#9fcbe8') +
          fade(ease((t - 3) * 4), label(0, 117, 4, 29)),
      ),
    ) +
    list(12, (i) => {
      const k = Math.floor(i / 3),
        p = ease((t - 2) * 13 - i);
      return group(
        mix(56 + i * 48, 89 + (i % 3) * 200 + (k % 2) * 62, p),
        mix(41, 147 + Math.floor(k / 2) * 56, p),
        slice,
        1 + 0.35 * p,
        15 * Math.sin(Math.PI * p),
      );
    });
  return [
    art,
    t < 2
      ? '12 slices ÷ 3 plates'
      : t < 3
        ? 'One for each plate, then repeat'
        : t < 3.47
          ? '12 ÷ 3 = 4'
          : '3 plates × 4 slices = 12',
  ];
}
function pennies(t) {
  const coins = list(4, (j) =>
    group(
      188,
      48 + j * 70,
      tint(-111, -30, 222, 62, blue) +
        list(3, (i) =>
          group(
            -68 + 68 * i,
            0,
            dot(0, 0, 25, '#f6ab67', '#a35320', 3) +
              dot(0, 0, 20, 'none', '#bf6b37') +
              label(0, 8, '1¢', 20, '#793713'),
            0.65 + 0.35 * ease(t * 3 - j * 0.55 - i * 0.2),
          ),
        ),
    ),
  );
  return [
    coins +
      pip(465, 55, 0.48) +
      label(463, 132, '4 rows', 31) +
      label(463, 180, '3 in each', 31) +
      fade(
        ease((t - 2) * 5),
        box(359, 211, 212, 62, '#d0f1e8', 18) + label(465, 252, '12 pennies', 30),
      ),
    t < 1 ? 'How many pennies?' : t < 2 ? '4 × 3 = ?' : t < 2.52 ? '4 × 3 = 12' : '12 ÷ 4 = 3',
  ];
}
function rug(t, f) {
  const intro = f.narration === 'overview';
  let pic =
    box(148, 28, 344, 256, '#f9ddab', 9, '#945129', 4) +
    list(13, (j) => line('M128 ' + (37 + j * 20) + 'h18m348 0h18', '#945129', 4));
  pic += list(12, (i) => {
    const r = Math.floor(i / 4),
      x = 200 + (i % 4) * 80,
      y = 76 + r * 80;
    const p = ease(t * (intro ? 6 : 9) - i * 0.8 + 1.9);
    return fade(
      p,
      group(
        x,
        y - 29 * (1 - p),
        box(-39, -39, 78, 78, [blue, mint, plum][r], 4) +
          (intro
            ? line('M0 -23L23 0L0 23L-23 0Z', '#ffffff99', 3)
            : label(0, 11, i + 1, 28, 'white')),
        p,
      ),
    );
  });
  pic += intro
    ? fade(
        ease((t - 1) * 3),
        line('M155 32h90v87h-90Z', gold, 6) +
          label(74, 72, '1 tile', 24) +
          line('M103 80L153 80', ink, 3),
      )
    : label(320, 22, '4 across', 22) + label(74, 163, '3 rows', 23);
  return [
    pic,
    intro
      ? ['Cover the rug', 'One tile covers one square unit', 'Area counts the squares inside'][
          Math.min(2, Math.floor(t))
        ]
      : t < 1
        ? '3 equal rows'
        : t < 2
          ? '4 × 3 = ?'
          : '4 × 3 = 12 square units',
  ];
}
function cans(t) {
  const move = ease((t - 1) * 1.3);
  let pic = fade(1 - move, label(209, 39, '12 cans', 29) + label(508, 39, '3 more', 29));
  pic += list(3, (j) =>
    fade(
      clamp((t - 1.42) * 3 - j * 0.38),
      tint(143, 25 + j * 95, 354, 82, mint) + label(541, 77 + j * 95, '5', 29),
    ),
  );
  pic += list(15, (i) => {
    const x = i < 12 ? 108 + 67 * (i % 4) : 508,
      y = 87 + Math.floor((i % 12) / (i < 12 ? 4 : 1)) * 79;
    const p = ease((t - 1) * 1.65 - i * 0.051);
    return group(
      mix(x, 184 + (i % 5) * 68, p),
      mix(y, 66 + Math.floor(i / 5) * 95, p),
      box(-23, -28, 46, 58, i < 12 ? blue : coral, 8) +
        box(-24, -30, 48, 7, '#c1d3de', 3, ink, 1) +
        box(-24, 24, 48, 7, '#c1d3de', 3, ink, 1) +
        line('M-16 4q10 -18 20 -3t18 -5', '#fff6d9', 6),
    );
  });
  return [pic, t < 1 ? 'How many rows of 5?' : t < 2 ? '12 + 3 = 15 cans' : '15 ÷ 5 = 3 rows'];
}
function votes(t) {
  const symbol =
    line('M0 -22L21 0L0 22L-21 0Z', '#a15c16', 2, gold) + line('M0 -22V22M-21 0H21', '#a15c16', 2);
  const visible = clamp((t - 1.05) * 1.6);
  let pic =
    tint(142, 12, 356, 69, blue) +
    label(205, 56, 'Key', 28) +
    group(278, 46, symbol) +
    label(395, 56, '= 3 votes', 28);
  pic += fade(
    visible,
    list(
      2,
      (j) =>
        label(93, 156 + j * 102, ['Kites', 'Slides'][j], 29) +
        list(j ? 2 : 4, (i) =>
          group(
            210 + i * 82,
            144 + j * 102,
            symbol +
              fade(
                ease((t - 2) * 5 - i * 0.89),
                list(3, (k) => dot(k * 16 - 16, 37, 6, mint)),
              ),
            0.98,
          ),
        ),
    ) + fade(ease((t - 3) * 4), label(560, 155, 12, 31) + label(560, 257, 6, 31)),
  );
  if (t < 1.25)
    pic += fade(1 - visible, pip(320, 183, 1) + label(320, 289, 'How many votes per picture?', 27));
  return [
    pic,
    t < 2 ? 'Read the key first' : t < 3 ? '4 pictures × 3 votes' : '12 votes is twice 6 votes',
  ];
}
function parts(t) {
  const split = ease((t - 1) * 2.4);
  const bar = list(4, (i) =>
    box(72 + i * 124, 117, 124 - 3 * split, 97, i === 0 ? blue : '#bedcff', 5, blue, 2),
  );
  return [
    label(320, 64, t < 1 ? 'One whole' : 'One whole, four equal parts', 29) +
      (t < 1 ? box(72, 117, 496, 97, blue, 9) : bar) +
      fade(
        split,
        list(4, (i) => label(133 + 124 * i, 263, '¼', 38)),
      ) +
      fade(ease((t - 2) * 3), line('M72 103v-12h122v12', ink, 4)),
    t < 1 ? '1 whole' : t < 2 ? 'Less than one whole' : '1 of 4 equal parts = ¼',
  ];
}
function hops(t) {
  const p = ease((t - 2) * 1.8),
    x = 72 + 124 * p;
  return [
    line('M72 178H568') +
      list(5, (i) =>
        fade(
          i % 4 ? ease(t - 1) : 1,
          line('M' + (72 + 124 * i) + ' 164v28') +
            label(72 + 124 * i, 236, ['0', '¼', '½', '¾', '1'][i], 34),
        ),
      ) +
      list(4, (i) =>
        line(
          'M' + (72 + i * 124) + ' 169q62 -120 124 0',
          i === 0 ? blue : mint,
          5,
          'none',
          (t - 1) * 4 - i,
        ),
      ) +
      group(x, 124 - 63 * Math.sin(Math.PI * p), pip(0, 0, 0.43)) +
      dot(x, 178, 9, coral),
    t < 1 ? 'From 0 to 1' : t < 2 ? '4 equal hops make 1 whole' : '1 hop = ¼',
  ];
}
function ruler(t) {
  const x = 66 + 78 * (1 - ease((t - 1) * 3));
  const bookmark = group(
    x,
    79,
    line('M0 0H381L354 31L381 62H0Z', '#77409d', 3, '#cda2ee') +
      list(5, (i) => dot(38 + i * 65, 32, 10, '#fff8df')),
  );
  return [
    bookmark +
      box(44, 159, 552, 110, '#ffe5a4', 12, '#95561c', 3) +
      list(
        5,
        (i) =>
          line('M' + (66 + i * 127) + ' 160v' + (i % 4 ? 32 : 48), ink, 4) +
          label(66 + i * 127, 247, ['0', '¼', '½', '¾', '1'][i], 31),
      ) +
      list(4, (i) =>
        fade(ease((t - 1.36) * 8 - i), line('M' + (72 + i * 127) + ' 208h114', palette[i % 3], 6)),
      ) +
      fade(ease((t - 2) * 3), line('M447 60v135', coral, 5) + label(447, 46, '¾ inch', 27)),
    t < 1 ? 'Measure to the nearest ¼ inch' : t < 2 ? 'Start at zero' : '3 quarter inches = ¾ inch',
  ];
}
function beans(t) {
  const lengths = [3, 4, 4, 5, 5];
  let pic =
    line('M71 215H569', ink, 5) +
    list(3, (i) => line('M' + (150 + 170 * i) + ' 205v22') + label(150 + i * 170, 260, i + 3, 29)) +
    label(320, 300, 'Length in inches', 22);
  pic += list(5, (i) => {
    const n = lengths[i],
      x = 150 + (n - 3) * 170,
      y = i === 2 || i === 4 ? 128 : 177,
      p = ease((t - 1) * 2.4 - i * 0.34);
    const a = 108 + i * 105,
      b = 183 - 24 * n;
    return (
      fade(
        1 - p,
        group(
          a,
          b,
          line(`M0 0q-18 ${n * 12} 0 ${n * 24}`, '#25804d', 18) +
            line(`M1 0q-18 ${n * 12} 0 ${n * 24}`, '#81c559', 10) +
            label(0, -20, n, 22),
        ),
      ) + fade(p, cross(mix(a, x, p), mix(b, y, p), palette[n - 3]))
    );
  });
  return [
    pic + fade(ease((t - 2) * 3), label(320, 54, '1 + 2 + 2 = 5 beans', 31)),
    t < 1 ? 'Which lengths repeat?' : t < 2 ? 'Stack equal lengths' : 'Each × stands for one bean',
  ];
}
function face(minutes, x, y, s) {
  const hand = (a, len, w, c) => group(0, 0, line('M0 5V-' + len, c, w), 1, a);
  return group(
    x,
    y,
    dot(0, 0, 107, '#fffefa', '#28577b', 7) +
      list(60, (i) =>
        group(0, 0, line('M0 -98v' + (i % 5 ? 5 : 12), '#34516f', i % 5 ? 1.5 : 4), 1, i * 6),
      ) +
      list(12, (i) =>
        label(Math.sin((Math.PI * i) / 6) * 70, Math.cos((Math.PI * i) / 6) * -70 + 8, i || 12, 20),
      ) +
      hand(minutes * 0.5, 48, 9, ink) +
      hand(minutes * 6, 80, 6, coral) +
      dot(0, 0, 7, ink),
    s,
  );
}
function tools(t) {
  if (t < 1)
    return [
      line('M70 108H570') +
        box(50, 151, 540, 84, '#ffe6a6', 9, '#9b5d1f') +
        list(11, (i) =>
          group(70 + i * 50, 0, line('M0 96v22') + line('M0 152v25') + label(0, 213, i, 21)),
        ) +
        dot(70 + 500 * ease(t), 108, 10, coral),
      'Equal spaces help us measure',
    ];
  return [
    face(580, 121, 124, 0.73) +
      group(243, 53, vessel(6), 0.72) +
      group(444, 64, melon(), 1.14) +
      list(3, (i) =>
        fade(
          0.28 + 0.72 * ease((t - 1) * 4 - i),
          label(120 + 200 * i, 253, ['Minutes', 'Liters', 'Kilograms'][i], 26),
        ),
      ),
    'Time, liquid volume and mass',
  ];
}
function clock(t) {
  const m = 580 + Math.round(20 * ease(t - 1) + 32 * ease((t - 2) * 1.6));
  return [
    face(m, 155, 146, 1.09) +
      label(155, 302, Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'), 29) +
      label(437, 53, '9:40', 31) +
      line('M437 68v54', blue, 5, 'none', ease(t - 1)) +
      fade(ease((t - 1) * 3), label(527, 101, '+20 min', 24) + label(437, 158, '10:00', 31)) +
      fade(ease((t - 2) * 2), line('M437 175v50', mint, 5) + label(527, 209, '+32 min', 24)) +
      label(437, 264, '10:32', 31),
    t < 1 ? '9:40 to 10:32' : t < 2 ? '20 minutes to the next hour' : '20 + 32 = 52 minutes',
  ];
}
function vessel(n) {
  return (
    box(0, 0, 214, 200, '#e4f7ff', 9, ink, 5) +
    list(8, (i) => fade(n - i, box(4, 173 - i * 24.4, 206, 23, i % 2 ? '#58c8ec' : '#36aede', 1))) +
    list(8, (i) => line('M190 ' + (173 - i * 24.4) + 'h21', ink, 3)) +
    box(-6, -6, 226, 12, ink, 6)
  );
}
function tank(t) {
  const n = 1 + 7 * ease(t - 1);
  return [
    group(230, 54, vessel(n)) +
      label(122, 96, '1 liter', 26) +
      box(89, 121, 66, 113, '#fdfcf1', 5, blue, 4) +
      box(91, 155, 62, 77, '#58c8ec', 3) +
      line('M90 120l17 -21h34l14 21', '#195293', 3, blue) +
      label(122, 201, '1 L', 24) +
      list(8, (i) => fade(n - i, label(481, 246 - i * 24.4, i + 1, 21))) +
      label(336, 295, 'Fish tank', 24),
    t < 1 ? '1 liter fills about ⅛' : t < 2 ? '8 layers of 1 liter' : 'About 8 liters',
  ];
}
function melon() {
  return (
    '<ellipse cx="68" cy="51" rx="67" ry="50" fill="#83b840" stroke="#286343" stroke-width="4"/>' +
    list(5, (i) => line('M68 3Q' + (68 + (i - 2) * 54) + ' 48 68 99', '#296c43', 6))
  );
}
function scale(t) {
  const n = 1 + 5 * ease(t - 1),
    dy = (6 - n) * 9;
  return [
    line('M320 167L255 287H385Z', ink, 5, '#a7cbe1') +
      line(`M103 ${167 - dy}L537 ${167 + dy}`, ink, 9) +
      dot(320, 167, 12, gold, ink, 4) +
      group(
        105,
        154 - dy,
        box(-80, 0, 160, 12, ink) +
          list(6, (i) =>
            fade(
              n - i,
              box(-62, -20 - i * 21, 124, 19, palette[i % 3], 4) +
                box(-55, -16 - i * 21, 113, 11, '#fffbe6', 2),
            ),
          ),
      ) +
      group(526, 154 + dy, box(-81, 0, 162, 12, ink) + group(-68, -102, melon())) +
      label(107, 269, Math.round(n) + ' book' + (Math.round(n) > 1 ? 's' : ''), 26) +
      label(515, 269, 'Watermelon', 25),
    t < 1
      ? '1 book is about 1 kg'
      : t < 2
        ? 'Add books until the scale balances'
        : 'About 6 kilograms',
  ];
}
function boundary(t) {
  return [
    list(12, (i) =>
      box(
        160 + (i % 4) * 80,
        34 + Math.floor(i / 4) * 80,
        78,
        78,
        i < 12 * ease(t - 1) ? '#7ddcc1' : '#d5e7f8',
        4,
        '#81a2bc',
      ),
    ) +
      line('M157 31H481V275H157Z', coral, 8, 'none', ease(t * 1.75)) +
      fade(ease((t - 0.45) * 3), label(318, 167, 'Inside', 34)) +
      label(83, 58, 'Edge', 25) +
      line('M117 50L152 34', ink, 3),
    t < 1 ? 'Perimeter measures the distance around' : 'Area measures the space inside',
  ];
}
function families(t) {
  const square = 'M-70 -70H70V70H-70Z';
  return [
    list(3, (i) => {
      const d = ['M-91 0L0 -60L91 0L0 60Z', 'M-91 -56H91V56H-91Z', square][i];
      const marks =
        i === 0
          ? list(4, (j) =>
              line('M' + (j % 2 ? 46 : -46) + ' ' + (j < 2 ? -40 : 20) + 'v20', ink, 4),
            )
          : list(4, (j) =>
              group(
                (j % 2 ? 1 : -1) * (i === 1 ? 91 : 70),
                (j < 2 ? -1 : 1) * (i === 1 ? 56 : 70),
                line('M0 0h16v16h-16Z', ink, 3),
                1,
                [0, 90, 270, 180][j],
              ),
            ) + (i === 2 ? list(4, (j) => group(0, 0, line('M0 -81v22', ink, 4), 1, j * 90)) : '');
      return group(
        112 + 208 * i,
        142,
        label(0, -102, ['Rhombus', 'Rectangle', 'Square'][i], 26) +
          line(d, palette[i], 5, palette[i] + '24') +
          fade(
            ease((t - i) * 3),
            marks + label(0, 122, ['Equal sides', 'Right angles', 'Both!'][i], 24),
          ),
      );
    }),
    t < 1
      ? '4 sides of equal length'
      : t < 2
        ? '4 right angles'
        : 'A square belongs to both groups',
  ];
}
function tiles(t) {
  const p = ease((t - 1) * 1.25),
    w = 4 + 4 * p,
    h = 4 - 2 * p;
  const art = list(16, (i) => {
    const row = Math.floor(i / 4),
      column = i % 4;
    const a = mix(230 + column * 60, 110 + column * 60 + (row >= 2 ? 240 : 0), ease(p * 2)),
      b = mix(66 + row * 60, 126 + (row % 2) * 60, ease((p - 0.5) * 2));
    return group(
      a,
      b,
      box(-29, -29, 58, 58, [blue, mint, plum, coral][row], 5) + label(0, 8, i + 1, 23, 'white'),
    );
  });
  return [
    art +
      fade(
        1 - clamp(6 * Math.min(p, 1 - p)),
        box(318 - w * 30, 154 - h * 30, 60 * w + 4, 60 * h + 4, 'none', 6, ink, 5),
      ) +
      fade(1 - clamp(6 * Math.min(p, 1 - p)), label(320, 26, p < 0.5 ? '4 ft' : '8 ft', 24)) +
      label(320, 305, 'Area = 16 square feet', 23) +
      fade(1 - clamp(6 * Math.min(p, 1 - p)), label(40, 165, p < 0.5 ? '4 ft' : '2 ft', 23)),
    t < 1
      ? '4 + 4 + 4 + 4 = 16 feet'
      : t < 2
        ? '8 + 2 + 8 + 2 = 20 feet'
        : 'Same area, different perimeter',
  ];
}
function halves(t) {
  return [
    list(2, (i) =>
      group(
        172 + i * 296,
        146,
        box(-106, -106, 212, 212, '#e0eff6', 2, ink, 4) +
          fade(
            ease((t - 1 - i * 0.42) * 4),
            line(i ? 'M-104 -104L104 104H-104Z' : 'M-104 -104H0V104H-104Z', mint, 3, '#71d9be') +
              line(i ? 'M-106 -106L106 106' : 'M0 -106V106', ink, 4) +
              label(-55, i ? 67 : 12, '½', 37) +
              label(0, 149, i ? 'Triangles' : 'Rectangles', 24),
          ),
      ),
    ),
    t < 1
      ? 'Can both squares show halves?'
      : t < 2
        ? 'Make two equal parts'
        : 'Different shapes, equal areas',
  ];
}
