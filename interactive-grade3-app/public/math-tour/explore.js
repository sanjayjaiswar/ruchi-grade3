// The session number connects each model to its Worktext and Teacher Guide spreads.
export const labs = [
  [2, 'Where does 37 land?', 'Move along the number line', 10, 7],
  [2, 'Trade tens for a hundred', 'Regroup 130 + 280', 1, 0],
  [2, 'Make enough ones to subtract', 'Trade blocks in 365 − 186', 3, 0],
  [2, 'Build four rows of five', 'Rows of five', 4, 1],
  [3, 'What if each group is empty?', 'Objects per group', 1, 1],
  [2, 'Build a fact from smaller facts', 'Columns in eight rows', 3, 1],
  [2, 'Split the seven columns', 'Columns on the blue side', 7, 5],
  [3, 'Change which factors go together', 'Group 2 × 5 × 3', 1, 0],
  [2, 'Build 40 with tens', 'Groups of forty', 4, 1],
  [2, 'Pack 20 into groups of four', 'Full groups', 5, 1],
  [2, 'Read the array two ways', 'Find the total or a missing factor', 1, 0],
  [2, 'Use multiplication to divide', 'Rows of five', 8, 2],
  [2, 'See the step that repeats', 'Add four each time', 2, 0],
  [1, 'Cover a rug completely', 'Tiles in place', 10, 3],
  [2, 'Count a row at a time', 'Rows of four', 3, 1],
  [2, 'Join two rectangles', 'Slide the two areas together', 1, 0],
  [2, 'Share 24 equally', 'Objects per group', 6, 1],
  [2, 'Two operations in one story', 'Pack the cans', 2, 0],
  [2, 'Read a graph with a different key', 'Hippo symbols counted', 4, 1],
  [1, 'Build one whole', 'Thirds shaded', 3, 1],
  [3, 'Count spaces along a line', 'Eighths from zero', 8, 1],
  [2, 'Two names for the same length', 'Split every third in half', 1, 0],
  [3, 'Can a fraction be greater than one?', 'Fourths of a board', 8, 4],
  [2, 'Keep one piece, change its size', 'Compare sixths and halves', 1, 0],
  [2, 'Compare four pieces of each whole', 'Show fourth selected piece and compare', 4, 2],
  [3, 'Plot the earthworm lengths', 'Measurements plotted', 8, 1],
  [5, 'How long was the game?', 'Minutes after 9:40', 52, 0],
  [2, 'Estimate the fish tank', 'One-liter sections', 8, 1],
  [2, 'How heavy is a watermelon?', 'Books on the scale', 6, 1],
  [3, 'Test a triangle from every angle', 'Turn the triangle', 6, 0],
  [2, 'What makes a square special?', 'Inspect each shape', 2, 0],
  [3, 'Same floor, different edge', 'Rearrange sixteen tiles', 1, 0],
  [3, 'How many panels make a fourth?', 'Rows covered', 4, 1],
];
const blue = '#2785dc',
  teal = '#23bc9e',
  gold = '#ffb544',
  gray = '#deebf6',
  ink = '#132a50';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const box = (x, y, w, h, color, r = 5) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  color +
  '"/>';
const text = (x, y, t, size = 24) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" fill="' +
  ink +
  '" text-anchor="middle" font-size="' +
  size +
  '" font-weight="900">' +
  t +
  '</text>';
const line = (x, y, x2, y2, color = ink, w = 3) =>
  '<line x1="' +
  x +
  '" x2="' +
  x2 +
  '" y1="' +
  y +
  '" y2="' +
  y2 +
  '" stroke="' +
  color +
  '" stroke-width="' +
  w +
  '" stroke-linecap="round"/>';
const circle = (x, y, r, c) =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
const dotGrid = (
  cols,
  rows,
  color,
  s = Math.min(48, 196 / rows, 484 / cols),
  x = 270 - (cols * s) / 2,
  y = 109 - (rows * s) / 2,
  square = false,
) =>
  many(rows * cols, (i) => {
    const a = i % cols,
      b = Math.floor(i / cols),
      c = color(i, a, b);
    return square
      ? box(x + a * s + 1, y + b * s + 1, s - 2, s - 2, c, 2)
      : circle(x + (a + 0.5) * s, y + (b + 0.5) * s, s * 0.39, c);
  });
const bar = (num, den, y, c = blue, x = 45, w = 450) =>
  many(den, (i) => box(x + (i * w) / den, y, w / den - 2, 55, i < num ? c : gray, 3));
const scale = (num, den, labels) =>
  line(46, 116, 494, 116) +
  many(den + 1, (i) => {
    const x = 46 + (448 * i) / den;
    return (
      line(x, 106, x, 126) +
      text(x, 158, labels(i), 22) +
      (i === num ? circle(x, 116, 12, blue) + line(x, 93, x, 67, blue, 4) : '')
    );
  });
function columns(values) {
  return many(
    3,
    (i) =>
      box(27 + i * 165, 26, 156, 166, ['#bddefc', '#ffe2a0', '#b4f2df'][i], 14) +
      text(105 + i * 165, 68, ['Hundreds', 'Tens', 'Ones'][i], 23) +
      text(105 + i * 165, 150, values[i], 50),
  );
}
export function model(n, k) {
  let pic = '',
    eq = '',
    why = '';
  switch (n) {
    case 1:
      pic =
        scale(k, 10, (i) => ([0, 5, 10].includes(i) ? 30 + i : '')) +
        text(46 + 44.8 * k, 51, 30 + k, 31);
      eq = 30 + k + ' rounds to ' + (k < 5 ? 30 : 40);
      why =
        k === 5
          ? '35 is exactly halfway. For this rule we round up.'
          : k === 7
            ? '37 is three steps from 40, but seven steps from 30.'
            : 'Move the dot past 35. Watch which ten is nearer.';
      break;
    case 2:
      pic = columns(k ? [4, 1, 0] : [3, 11, 0]);
      eq = k ? '400 + 10 = 410' : '300 + 110 = 410';
      why =
        'Three tens and eight tens make eleven tens. Trade ten of them for a hundred. The total stays the same.';
      break;
    case 3:
      pic = columns(
        [
          [3, 6, 5],
          [3, 5, 15],
          [2, 15, 15],
          [1, 7, 9],
        ][k],
      );
      eq = k === 3 ? '365 − 186 = 179' : '365 − 186';
      why = [
        'Five ones cannot cover six ones. Trade one ten for ten ones.',
        'Now trade one hundred for ten tens so you can subtract eight tens.',
        'The blocks still make 365. Take away one hundred, eight tens and six ones.',
        'Check by adding back what you took away. 179 plus 186 is 365.',
      ][k];
      break;
    case 4:
    case 6:
    case 7:
    case 9:
    case 10:
    case 11:
    case 12:
    case 14:
    case 15:
    case 17: {
      const [cols, rows, lit, formula, note] = {
        4: [
          5,
          4,
          k * 5,
          k + ' × 5 = ' + k * 5,
          'Add one row and five more dots turn blue. Four rows fill the array.',
        ],
        6: [
          3,
          8,
          k,
          k + ' × 8 = ' + k * 8,
          'One column has eight dots. Two more columns add sixteen to make twenty-four.',
        ],
        7: [
          7,
          8,
          k,
          k * 8 + ' + ' + (7 - k) * 8 + ' = 56',
          'Try a split after five columns. Forty blue and sixteen gold make the same fifty-six dots.',
        ],
        9: [
          4,
          4,
          k * 4,
          k + ' × 40 = ' + k * 40,
          'Each square stands for ten. Four in a row stand for forty. Count the tens first.',
        ],
        10: [
          4,
          5,
          k * 4,
          k + ' groups · ' + (20 - k * 4) + ' left',
          'Each row packs four more. When every dot is packed, count the rows to solve 20 divided by 4.',
        ],
        11: [
          5,
          3,
          15,
          k ? '15 ÷ 3 = 5' : '3 × 5 = 15',
          'Use the same dots. Multiplication counts all of them. Division finds how many are in one row.',
        ],
        12: [
          5,
          8,
          k * 5,
          k === 8 ? '40 ÷ 5 = 8' : k + ' × 5 = ' + k * 5,
          'Build rows of five until you reach forty. The number of rows is the missing factor.',
        ],
        14: [
          5,
          2,
          k,
          k + ' of 10 tiles',
          'Check every space. Ten equal square tiles cover the entire rug exactly once.',
        ],
        15: [
          4,
          3,
          k * 4,
          k + ' × 4 = ' + k * 4 + ' square units',
          'The width stays four units. Each new row adds four square units of area.',
        ],
        17: [
          6,
          4,
          k,
          4 * k + ' shared · ' + (24 - 4 * k) + ' left',
          'Put one in each of four groups at a time. When all 24 are shared, each row has six.',
        ],
      }[n];
      pic = dotGrid(
        cols,
        rows,
        (i, a, b) =>
          n === 7
            ? a < k
              ? blue
              : gold
            : n === 11
              ? k && b !== 0
                ? gray
                : blue
              : ([6, 17].includes(n) ? a : i) < lit
                ? blue
                : gray,
        undefined,
        undefined,
        undefined,
        [9, 14, 15].includes(n),
      );
      eq = formula;
      why = note;
      break;
    }
    case 5:
      pic = many(
        6,
        (i) =>
          box(27 + 82 * i, 67, 75, 82, gray, 18) + (k ? circle(64 + 82 * i, 108, 21, teal) : ''),
      );
      eq = '6 × ' + k + ' = ' + 6 * k;
      why =
        'Keep the six boxes. Put one object in each, then empty every box. Count only the objects inside.';
      break;
    case 8:
      pic = dotGrid(
        5,
        6,
        (i, a, b) => (k ? (b < 3 ? blue : teal) : [blue, teal, gold][Math.floor(b / 2)]),
        32,
      );
      eq = k ? '2 × (5 × 3) = 30' : '(2 × 5) × 3 = 30';
      why = k
        ? 'Two groups of fifteen still make thirty.'
        : 'Three groups of ten make thirty. Change the grouping and compare.';
      break;
    case 13:
      pic = many(
        3,
        (i) =>
          bar(i <= k ? 8 + i * 4 : 0, 16, 13 + 69 * i, teal, 28, 395) +
          text(471, 50 + 69 * i, i <= k ? 8 + i * 4 : '?', 29),
      );
      eq = ['8', '8 + 4 = 12', '12 + 4 = 16'][k];
      why = 'Look at the new squares in each row. Adding four each time gives the rule.';
      break;
    case 16:
      pic =
        dotGrid(5, 3, () => blue, 48, k ? 54 : 28, 37, true) +
        dotGrid(4, 3, () => gold, 48, k ? 294 : 320, 37, true);
      eq = k ? '15 + 12 = 27 square units' : '5 × 3 and 4 × 3';
      why =
        'The two rectangles can share an edge. Since no square sits on another, add the two areas.';
      break;
    case 18:
      pic =
        dotGrid(k === 2 ? 5 : 6, k === 2 ? 3 : 2, () => blue, 43, k === 2 ? 162 : 62) +
        (k < 2 ? text(352, 121, '+', 38) + dotGrid(1, 3, () => (k ? gold : gray), 43, 407) : '');
      eq = ['12 cans', '12 + 3 = 15', '15 ÷ 5 = 3 rows'][k];
      why = [
        'There are twelve cans to start. Three more are coming.',
        'Add the new cans before you make rows of five.',
        'Three rows hold all fifteen cans. Check by multiplying three times five.',
      ][k];
      break;
    case 19:
      pic =
        text(270, 43, '1 symbol = 4 animals') +
        many(
          4,
          (i) =>
            box(44 + i * 116, 67, 103, 86, i < k ? '#b6e8fa' : gray, 16) +
            (i < k
              ? dotGrid(2, 2, () => blue, 32, 63 + i * 116, 78) +
                text(95 + 116 * i, 190, 4 * (i + 1))
              : ''),
        );
      eq = k + ' × 4 = ' + 4 * k;
      why =
        'Here the key is four animals. Count by fours to find how many hippos the four symbols represent.';
      break;
    case 20:
      pic = bar(k, 3, 80);
      eq = k + '/3' + (k === 3 ? ' = 1' : '');
      why = 'The bottom number stays three. The top number changes as you shade more equal parts.';
      break;
    case 21:
      pic = bar(k, 8, 11, teal, 46, 448) + scale(k, 8, (i) => (i === 0 ? '0' : i === 8 ? '1' : ''));
      eq = k + '/8' + (k === 8 ? ' = 1' : '');
      why = 'Count the spaces from zero. Seven eighths is one step short of a whole.';
      break;
    case 22:
    case 24:
    case 25: {
      const [a, b, c, d] =
        n === 22 ? [1, 3, k ? 2 : 1, k ? 6 : 3] : n === 24 ? [1, 6, 1, k ? 2 : 6] : [k, 8, k, 6];
      pic = bar(a, b, 18, blue) + bar(c, d, 139, teal);
      eq = a + '/' + b + (a * d === b * c ? ' = ' : ' < ') + c + '/' + d;
      why =
        n === 22
          ? 'Cut each third in half. The end of the shading stays put, so one third equals two sixths.'
          : n === 24
            ? 'Take one piece from each strip. A half is larger because the whole is split into fewer equal pieces.'
            : 'Both strips are the same length. For the same positive count, sixths cover more than eighths.';
      break;
    }
    case 23:
      pic = bar(Math.min(k, 4), 4, 78, blue, 30, 232) + bar(Math.max(k - 4, 0), 4, teal, 278, 232);
      eq = k + '/4' + (k % 4 ? '' : ' = ' + k / 4);
      why =
        'Each board is one whole. Four fourths fill one board. Keep counting to fill the second board.';
      break;
    case 26: {
      const data = [0, 1, 1, 2, 3, 5, 5, 6].slice(0, k);
      pic =
        line(36, 147, 504, 147) +
        many(
          7,
          (i) =>
            line(54 + 72 * i, 140, 54 + 72 * i, 155) +
            text(54 + 72 * i, 186, ['1¼', '1½', '1¾', '2', '2¼', '2½', '2¾'][i], 23) +
            many(data.filter((t) => t === i).length, (j) =>
              text(54 + 72 * i, 122 - j * 46, '×', 42),
            ),
        );
      eq = k + ' of 8 lengths plotted';
      why =
        'Each mark is one earthworm. The scale steps by a quarter inch. Equal lengths stack above the same mark.';
      break;
    }
    case 27: {
      const minutes = (40 + k) % 60,
        now = (k < 20 ? '9' : '10') + ':' + String(minutes).padStart(2, '0');
      pic =
        line(53, 103, 487, 103, gray, 12) +
        line(53, 103, 53 + (k * 434) / 52, 103, teal, 12) +
        many(
          3,
          (i) =>
            circle([53, 220, 487][i], 103, 8, ink) +
            text([53, 220, 487][i], 157, ['9:40', '10:00', '10:32'][i], 24),
        ) +
        text(270, 55, now, 38);
      eq = (k <= 20 ? k : '20 + ' + (k - 20) + ' = ' + k) + ' minutes';
      why =
        'Stop at ten o’clock. The first jump takes twenty minutes. The next thirty-two minutes complete the game.';
      break;
    }
    case 28:
      pic =
        many(8, (i) => box(104, 177 - i * 21, 332, 20, i < k ? '#49bff7' : gray, 2)) +
        line(99, 20, 99, 201) +
        line(441, 20, 441, 201) +
        line(99, 201, 441, 201);
      eq = k + ' of 8 equal sections';
      why =
        'One liter fills about one eighth of this fish tank. It takes about eight liters to fill the tank.';
      break;
    case 29:
      pic =
        many(
          k,
          (i) =>
            box(70, 180 - 27 * i, 145, 25, i % 2 ? blue : teal) +
            box(83, 185 - 27 * i, 131, 15, 'white'),
        ) +
        circle(385, 121, 82, '#31b58f') +
        many(
          5,
          (i) =>
            '<path d="M385 42 Q' +
            (385 + (i - 2) * 68) +
            ' 121 385 200" fill="none" stroke="#087162" stroke-width="7"/>',
        ) +
        line(38, 208, 499, 208);
      eq = k + ' books ≈ ' + k + ' kg';
      why =
        'Each large book is about one kilogram. The watermelon feels as heavy as six books. Its mass is about six kilograms.';
      break;
    case 30:
      pic =
        '<g transform="translate(270 108) rotate(' +
        k * 60 +
        ')"><path d="M0 -100L86.6 50H-86.6Z" fill="#a7defc" stroke="#1a6fb3" stroke-width="5"/>' +
        many(3, (i) => '<g transform="rotate(' + i * 120 + ')">' + line(0, 38, 0, 62) + '</g>') +
        '</g>';
      eq = '3 equal sides · 0 right angles';
      why =
        'The little ticks show equal sides. Turn the triangle. It still belongs in both groups.';
      break;
    case 31:
      pic =
        k === 0
          ? '<path d="M125 108L270 25L415 108L270 191Z" fill="#74d7cd" stroke="#203965" stroke-width="4"/>'
          : box(
              k === 1 ? 110 : 184,
              22,
              k === 1 ? 320 : 172,
              172,
              k === 1 ? '#8dcfff' : '#ffd37a',
              0,
            ) +
            many(
              4,
              (i) =>
                box(
                  (k === 1 ? 110 : 184) + (i % 2 ? (k === 1 ? 298 : 150) : 0),
                  i < 2 ? 22 : 172,
                  22,
                  22,
                  ink,
                  0,
                ) +
                box(
                  (k === 1 ? 110 : 184) + (i % 2 ? (k === 1 ? 302 : 150) : 0),
                  i < 2 ? 22 : 176,
                  18,
                  18,
                  k === 1 ? '#8dcfff' : '#ffd37a',
                  0,
                ),
            );
      eq = ['Rhombus', 'Rectangle', 'Square'][k];
      why = [
        'This rhombus has four equal sides. Its corners are not right angles.',
        'This rectangle has four right angles. Its sides are not all equal.',
        'Four equal sides and four right angles! A square is both a rectangle and a rhombus.',
      ][k];
      break;
    case 32: {
      const c = k ? 8 : 4,
        r = k ? 2 : 4;
      pic =
        dotGrid(c, r, () => teal, 47, undefined, undefined, true) +
        '<rect x="' +
        (270 - c * 23.5) +
        '" y="' +
        (109 - r * 23.5) +
        '" width="' +
        c * 47 +
        '" height="' +
        r * 47 +
        '" fill="none" class="trace" pathLength="1" stroke="#bd550e" stroke-width="6"/>';
      eq = '16 square feet · ' + (k ? 20 : 16) + ' feet around';
      why =
        'Move all sixteen tiles into a new rectangle. The floor area stays the same, but the orange boundary changes length.';
      break;
    }
    case 33:
      pic = dotGrid(2, 4, (i, a, b) => (b < k ? blue : gray), 51, undefined, undefined, true);
      eq = k + ' of 4 rows = ' + 2 * k + '/8';
      why = 'One row covers two panels out of eight. That is one fourth of the entire solar array.';
      break;
  }
  return { pic, eq, why };
}
