import type { ProblemVisualSection, ProblemVisualSpec } from '../../data/lessons/lesson-runtime.types';

const area = (label: string, rows: number, columns: number, caption: string, extra: {
  shadeBeforeRows?: number; shadeBeforeColumns?: number; splitAfterRows?: number;
} = {}): ProblemVisualSection => ({
  kind: 'array', item: 'square', unitModel: 'square-unit', label, rows, columns, caption, ...extra
});

const objects = (label: string, rows: number, columns: number, caption: string, teachingBuild?: 'rows' | 'share'): ProblemVisualSection => ({
  kind: 'array', item: 'circle', label, rows, columns, caption, teachingBuild
});

const table = (label: string, columns: string[], rows: string[][]): ProblemVisualSection => ({ kind: 'data-table', label, columns, rows });
const facts = (label: string, ...pairs: [string, string][]): ProblemVisualSection =>
  ({ kind: 'related-facts', label, rows: pairs.map(([left, right]) => ({ left, right })) });
const note = (label: string, text: string): ProblemVisualSection => ({ kind: 'note', label, text });
const picture = (label: string, unitSize: number, keyLabel: string, rows: [string, number][]): ProblemVisualSection =>
  ({ kind: 'data-chart', chart: 'picture', label, unitSize, keyLabel, values: rows.map(([label, value]) => ({ label, value })) });
const bars = (label: string, unitSize: number, maxValue: number, scaleLabel: string, rows: [string, number][], caption: string, segmentByUnit = false): ProblemVisualSection =>
  ({ kind: 'data-chart', chart: 'bar', label, maxValue, unitSize, axisTicks: Array.from({ length: maxValue / unitSize + 1 }, (_, tick) => tick * unitSize), scaleLabel, values: rows.map(([label, value]) => ({ label, value })), caption, segmentByUnit });

type LessonTeaching = { title: string; build: (source: readonly ProblemVisualSection[]) => ProblemVisualSection[] };
const keep = (title: string, ...after: ProblemVisualSection[]): LessonTeaching => ({ title, build: (source) => [...source, ...after] });
const model = (title: string, ...before: ProblemVisualSection[]): LessonTeaching => ({
  title,
  build: (source) => [...before, ...source.filter((section) => section.kind === 'equations' || section.kind === 'note')]
});

// One entry for each existing activity in these three lessons. The problem keys, exact
// worksheet prompts, answers and provenance stay in the source problem record.
const teaching: Readonly<Record<string, LessonTeaching>> = {
  '15-s1-try-connect': keep('See the missing tiles without counting one by one',
    facts('One rectangle, two ways to count', ['3 rows of 5 → 5 + 5 + 5', '5 columns of 3 → 3 + 3 + 3 + 3 + 3'], ['Both count 15 tiles.', 'Neither counts around the edge.'])),
  '15-s1-prepare-practice': model('Rows and columns count the same floor',
    area('Prepare: 3 rows of 4', 3, 4, 'Trace one row of 4 and repeat it three times. 4, 8, 12. Turn your thinking around: 4 columns of 3 still count 12.', { shadeBeforeRows: 1 }),
    area('Lupita’s floor: 4 columns of 5', 5, 4, 'Start down the first column. Count 5, 10, 15, 20 across the floor. The same floor has 5 rows of 4; no tile is added or lost.', { shadeBeforeColumns: 1 })),
  '15-s2-try-model': keep('Turn centimeter lengths into square centimeters',
    facts('The numbers describe different things', ['4 cm and 2 cm measure sides.', '8 cm² counts tiles covering the inside.'])),
  '15-s2-connect-apply': model('Look for the missing factor or the missing area',
    area('10 square centimeters with 5 in a row', 2, 5, 'One row covers 5 cm². A second row covers the remaining 5 cm². Two rows of 1-cm tiles make the width 2 cm, not 2 cm².', { shadeBeforeRows: 1 }),
    facts('Decide what is unknown first', ['3-unit square: both sides are known.', '3 × 3 = 9 square units'], ['Mola: both sides are known.', '8 × 6 = 48 square inches'])),
  '15-s2-practice': model('Put a target between two products',
    table('Check which side is long enough', ['Area needed', 'Just too small', 'Meets the goal'], [
      ['Square larger than 32', '5 × 5 = 25', '6 × 6 = 36'],
      ['Width 6, area larger than 50', '6 × 8 = 48', '6 × 9 = 54']
    ]),
    note('Before you calculate', 'A square changes both sides together. In the second row, only the unknown side changes: each extra column adds 6 square units.')),
  '15-s3-compare-paintings': model('The painting with the longer side can cover less',
    area('First painting: 9 by 9', 9, 9, 'Think of 8 rows of 9, then one extra row of 9. That is 72 + 9 = 81 square inches.', { shadeBeforeRows: 8 }),
    area('Second painting: 10 by 8', 8, 10, 'The first 9 columns also cover 72 square inches. The extra column adds 8 rather than 9. The difference is just 1 square inch.', { shadeBeforeColumns: 9 })),
  '15-s3-connect-apply': model('Different outlines can have the same area',
    area('Pilar’s 9-by-2 rectangle', 2, 9, 'Two rows of nine make 18. In each row, circle groups of 3: there are six groups altogether.', { shadeBeforeColumns: 3 }),
    area('A 6-by-3 rectangle', 6, 3, 'Use those same six groups as six rows of three. The shape changes, but all 18 squares are still here.', { shadeBeforeRows: 1 }),
    note('Match the unit to the object', 'The table uses feet, so its area is in square feet. The photo is measured in inches, so its area is in square inches.')),
  '15-s3-practice': model('Subtract the covered part, not the edge lengths',
    { kind: 'tape', label: 'Wall area = covered + visible', totalLabel: '10 × 10 = 100 square feet',
      parts: [{ label: '40 ft²', sublabel: '8 × 5 flag', weight: 4 }, { label: '60 ft²', sublabel: 'wall still visible', weight: 6, emphasize: true }],
      equations: ['100 − 40 = 60 square feet'], caption: 'The flag hides part of the wall. Subtract its whole area once; do not subtract 8 or 5 by itself.' },
    facts('Check the rug comparison', ['5 × 3 = 15 square feet', '4 × 4 = 16 square feet'], ['5 is the longer side.', '16 is the larger area.'])),
  '15-s4-problems-1-3': model('Catch the mistake: side lengths are not tile counts',
    area('Yoshi’s 7-by-5 rectangle', 5, 7, 'The shaded row has 7 tiles, but it is only one row. 7 + 5 joins two side counts; 7 + 7 + 7 + 7 + 7 counts the whole inside.', { shadeBeforeRows: 1 }),
    note('Compare amount available with amount needed', 'The garden needs 4 rows of 3 square yards, or 12. Fourteen square yards is enough, with 2 square yards’ worth left.')),
  '15-s4-problems-4-journal': model('Find matching factor pairs, then explain the area',
    table('Same product, different dimensions', ['Length', 'Width', 'Area'], [['6 yards', '4 yards', '24 yd²'], ['8 yards', '3 yards', '24 yd²']]),
    area('Quilt: 45 fabric squares with 9 in each row', 5, 9, 'Count by 9 until you reach 45. Five rows means the quilt is 5 squares wide. Check by multiplying 5 × 9.', { shadeBeforeRows: 1 })),
  '17-s1-try-connect': keep('Tell three different stories about one equal array',
    table('The bananas stay the same; the question changes', ['What do you know?', 'What are you finding?', 'Equation'], [
      ['2 bunches, 6 in each', 'Total bananas', '2 × 6 = 12'],
      ['12 bananas, 2 bunches', 'Bananas in each bunch', '12 ÷ 2 = 6'],
      ['12 bananas, 6 in each', 'Number of bunches', '12 ÷ 6 = 2']
    ])),
  '17-s1-prepare-practice': model('Use the same product to answer two kinds of story',
    { kind: 'tape', label: '24 dragon fruits shared into 3 boxes', totalLabel: '24 dragon fruits',
      parts: [{ label: '8', sublabel: 'Box 1', emphasize: true }, { label: '8', sublabel: 'Box 2' }, { label: '8', sublabel: 'Box 3' }],
      equations: ['24 ÷ 3 = 8 fruits per box', '3 × 8 = 24 fruits'], caption: 'The total and the number of boxes are known. The length of one equal part is the answer.' },
    objects('Four rows of six flowers', 4, 6, 'If the question asks for all the flowers, multiply. To write a division story instead, give the total of 24 plus either the 4 rows or the 6 per row.')),
  '17-s2-try-model': keep('Share until every tank has the same number',
    note('How you know you are done', 'After five rounds there are 5 in each tank, so only 20 are placed. The last 4 give each tank one more. The number of rounds is the number in each tank.')),
  '17-s2-connect-apply': model('Division can ask for the number of groups or the size of each group',
    table('Label the blank before choosing an operation', ['Story', 'What is missing?', 'Matching equation'], [
      ['24 corals, 6 in each tank', 'How many tanks', '? × 6 = 24'],
      ['30 photos, 6 on each page', 'How many pages', '? × 6 = 30'],
      ['9 kits, 4 pencils in each', 'How many pencils altogether', '9 × 4 = ?'],
      ['21 apples, 3 baskets', 'Apples in each basket', '3 × ? = 21']
    ]),
    note('Connect to the original coral story', 'Sharing 24 corals into 4 known tanks finds 6 per tank. Making tanks of 6 finds 4 tanks. Both tell the same fact, with a different answer unit.')),
  '17-s2-practice': model('Keep the class size fixed as more students arrive',
    table('Modern dance: 3 students in every group', ['Students', 'Groups', 'Check'], [['15', '5', '5 × 3 = 15'], ['30', '10', '10 × 3 = 30']]),
    note('What doubled?', 'Twice as many students means twice as many groups, not twice as many in a group. For the two folk-dance classes of 8, both group counts are known and the total is missing.')),
  '17-s3-try-model': model('Build complete rows of six, then count the rows',
    objects('Marching band: 42 people, 6 to a row', 7, 6, 'Build one whole row at a time: 6, 12, 18, 24, 30, 36, 42. Stop when all people are in rows. Count the 7 rows, not the 6 people in one row.', 'rows'),
    facts('This time the number of rows is unknown', ['7 rows × 6 people in a row = 42 people', '42 people ÷ 6 people in a row = 7 rows'])),
  '17-s3-connect-apply': model('Draw an array that matches the question',
    objects('Crayons: start with 8 across', 3, 8, 'Make full rows of eight until you have used all 24 crayons. There are three rows.'),
    objects('Shirts: start with 4 rows', 4, 5, 'Now the number of rows is given. Share 20 shirts equally into 4 rows and count across one row: 5 shirts per row.')),
  '17-s3-practice': model('Check a division answer by rebuilding the total',
    table('Three pieces of an array', ['Story', 'Rows or shelves', 'In each', 'Total'], [
      ['Baskets', '4', '5', '20'],
      ['Paint jars', '5', '9', '45'],
      ['Frames', '6', '9', '54'],
      ['Drawing pads', '3', '10', '30']
    ]),
    note('Cover the column you need to find', 'If you hide a total, multiply the two visible numbers. If you hide a side of the array, divide the total by the known side.')),
  '17-s4-try-model': model('A missing side length is an unknown number of tiles across',
    area('Salam: 6 rows covering 48 square inches', 6, 8, 'The known length down the left is 6 inches. Divide the 48 tiles into those 6 rows. Each row has 8 one-inch tiles, so the other side is 8 inches long.', { shadeBeforeRows: 1 }),
    facts('Use the right unit', ['48 square inches measures the inside.', '8 inches measures the unknown side.'])),
  '17-s4-connect-apply': model('Some stories give the area; others ask for it',
    table('Pick where the blank goes', ['Model', 'What is known?', 'What to find'], [
      ['Salam’s rectangle', '56 square inches, 7 rows', 'Length: 56 ÷ 7 = 8 inches'],
      ['Sidewalk', '2 ft by 9 ft', 'Area: 2 × 9 = 18 square feet'],
      ['Patio with 35 tiles', '5 per row or 7 per row', '7 rows of 5 or 5 rows of 7']
    ]),
    note('A twist in the patio problem', 'The same 35 tiles make either array. The number of rows changes, but the number of tiles does not.')),
  '17-s4-practice': model('Count squares first; measure length separately',
    area('Game board: 7 by 9 squares', 7, 9, 'There are 63 squares. If a square is 2 inches along an edge, the board is 7 × 2 = 14 inches on one side and 9 × 2 = 18 inches on the other.', { shadeBeforeRows: 1 }),
    facts('Compare with one-foot tiles', ['Entrance: 42 ÷ 7 = 6 rows.', 'Quilt: 36 ÷ 9 = 4 feet.']),
    note('A unit check', 'Seven squares along a side is a count. Fourteen inches is the length of that side. They are not two answers to the same question.')),
  '17-s5-example-3': model('Adding the two given numbers can mix up units',
    objects('Aba: 7 days with 3 servings each', 7, 3, 'Each row is one day. Counting 3, 6, 9, 12, 15, 18, 21 counts servings. Adding 7 days to 3 servings in a day does not count all the servings.'),
    facts('The other stories are missing a factor', ['18 problems over 3 days → 6 per day', '54 students, 9 per team → 6 teams'], ['Same answer number', 'Different meaning: per day vs. number of teams'])),
  '17-s5-final-journal': model('Show why two methods agree',
    objects('Journal: 12 pictures with 3 in each row', 4, 3, 'Draw rows of three until you reach twelve. You drew four rows. Start again with a fact you know: 4 × 3 = 12, so 12 ÷ 3 = 4.'),
    facts('Recognize the same story as a multiplication or division equation', ['6 friends × 7 ferns each = 42 ferns', '42 ferns ÷ 6 friends = 7 ferns each'])),
  '19-s1-try-connect': keep('Read two graphs without mistaking symbols for points',
    table('Match symbols, scale steps and points', ['Player', 'Symbols or bar steps', 'Points'], [
      ['Abu', '1', '2'], ['Ode', '3', '6'], ['Gil', '5', '10'], ['Max', '4', '8']
    ])),
  '19-s1-prepare-practice': model('Read the key again when you switch graphs',
    picture('Jamila’s haircuts', 5, 'One symbol stands for 5 haircuts.', [['Monday', 10], ['Tuesday', 20], ['Wednesday', 30], ['Thursday', 15]]),
    facts('A symbol is not always one, and not always five', ['Soccer: one symbol or one bar step represents 3 votes.', 'Haircuts: one symbol represents 5 haircuts.'], ['Thursday has 3 symbols.', '3 × 5 = 15 haircuts.'])),
  '19-s2-try-model': model('Line up matching groups to see the difference',
    picture('Kashi’s season survey', 5, 'One symbol stands for 5 students.', [['Winter', 20], ['Summer', 30]]),
    facts('Count only the extra symbols', ['Four summer symbols match the four winter symbols.', 'Two summer symbols are left.'], ['2 symbols × 5 students per symbol', '10 more students chose summer.'])),
  '19-s2-connect-apply': model('Decode, combine, then compare',
    picture('Kashi’s full season survey', 5, 'One symbol stands for 5 students.', [['Winter', 20], ['Spring', 15], ['Summer', 30], ['Fall', 25]]),
    { kind: 'tape', label: 'Spring and fall together, compared with summer', totalLabel: '40 students chose spring or fall',
      topParts: [{ label: '15 spring', startPart: 0, partCount: 1 }, { label: '25 fall', startPart: 1, partCount: 2 }],
      parts: [{ label: '15', weight: 3 }, { label: '15', weight: 3 }, { label: '10', weight: 2, emphasize: true }],
      braces: [{ label: '30 chose summer', startPart: 0, partCount: 2 }, { label: '10 more', startPart: 2, partCount: 1 }],
      caption: 'First add the two groups named in the question. Then subtract summer’s 30 from their combined 40.' }),
  '19-s2-practice': model('One extra symbol can mean four animals or six students',
    picture('Animal visits', 4, 'One symbol stands for 4 animals.', [['Snakes', 12], ['Hippos', 16], ['Elephants', 28]]),
    picture('Favorite flowers', 6, 'One symbol stands for 6 students.', [['Roses', 18], ['Lilies', 36], ['Sunflowers', 54], ['Poppies', 60]]),
    facts('Use the key that belongs to each picture', ['Hippos have 1 more symbol than snakes.', '1 × 4 = 4 more animals'], ['Sunflowers have 3 more symbols than lilies.', '3 × 6 = 18 more students'])),
  '19-s3-try-model': model('Read the amounts before finding the gap to the goal',
    bars('Money raised by two grades', 10, 100, 'Each tick is $10.', [['Grade 3', 80], ['Grade 4', 60]], 'Read each bar against the same scale. Eight steps mean $80, not $8.'),
    { kind: 'tape', label: 'The whole bar is the $300 goal', totalLabel: '$300 needed',
      parts: [{ label: '$80', sublabel: 'Grade 3', weight: 8 }, { label: '$60', sublabel: 'Grade 4', weight: 6 }, { label: '$160', sublabel: 'Still needed', weight: 16, emphasize: true }],
      equations: ['$80 + $60 = $140', '$300 − $140 = $160'], caption: 'Add only the money already raised. Subtract that total from the goal.' }),
  '19-s3-connect-apply': model('A question about all grades needs all five bars',
    bars('Money raised for the wind turbine', 10, 100, 'Dollars, in steps of 10', [['Grade 2', 50], ['Grade 3', 80], ['Grade 4', 60], ['Grade 5', 90], ['Grade 6', 40]], 'Line up bar ends to compare or read each end against the numbered scale.'),
    facts('Combine amounts without losing your place', ['$50 + $80 + $60 + $90 + $40 = $320', 'An easy check: pair $50 + $90 and $60 + $40, then add $80.'], ['$320 is the total from all five grades.', '$140 on the previous page was only Grades 3 and 4.'])),
  '19-s3-practice': model('Decide whether to add bars or compare them',
    bars('National park graph: four bars used in the comparisons', 2, 10, 'Number on the graph', [['Yellowstone', 10], ['Death Valley', 6], ['Joshua Tree', 4], ['Yosemite', 8]], 'Two shorter bars can combine to equal one longer bar. A difference uses subtraction, not addition.'),
    facts('Read the question before using the bars', ['“Equals … plus …” → compare Yellowstone’s 10 with 6 + 4.', '“2 less than” → compare Death Valley’s 6 with Yosemite’s 8.'], ['“Two least milk days” → find just the two shortest bars.', '“Week total” → add every day, including those two.'])),
  '19-s4-try-model': model('Move one table row onto the graph at a time',
    table('Use the 5-minute step to place the points', ['Week', 'Minutes from table', 'Steps of 5'], [['1', '5', '1'], ['2', '30', '6'], ['3', '15', '3'], ['4', '25', '5'], ['5', '20', '4']]),
    bars('Alo’s bullroarer practice', 5, 30, 'Minutes, in steps of 5', [['Week 1', 5], ['Week 2', 30], ['Week 3', 15], ['Week 4', 25], ['Week 5', 20]], 'Week 2 reaches 30 after six 5-minute steps. On the picture graph the same row needs six symbols.', true)),
  '19-s4-connect-apply': model('Choose a scale that is easy to read',
    table('Test the scale against the values you need to show', ['Values', 'Scale you could use', 'What you notice'], [
      ['Alo: 5, 15, 20, 25, 30 minutes', '5 minutes', 'All five bar ends land on numbered marks.'],
      ['Those same minute values', '10 minutes', '5, 15 and 25 land halfway between marks.'],
      ['Ramón’s insect table', '2 insects', 'Use the same scale and category values in both graphs.']
    ]),
    note('Keep the two displays consistent', 'For the insect table, every 2 insects become one picture symbol or one bar step. Add a title and category labels so another reader knows what each row means.')),
  '19-s4-practice': model('Choose the step to match the data, not the topic',
    bars('Favorite whales', 5, 30, 'Students, in steps of 5', [['Beluga', 10], ['Blue', 5], ['Humpback', 20], ['Pilot', 30], ['Right', 15]], 'Pilot reaches 30 at six steps. Blue reaches 5 at one step. Neither is a count of the tick labels.'),
    facts('Check the sports key on the actual numbers', ['4, 10, 16 and 18 are all multiples of 2.', 'Use 2, 5, 8 and 9 symbols, in the same order.'], ['The game graph can use steps of 4.', 'Choose that scale for the game data, not because it worked in an earlier graph.'])),
  '19-s5-example-3': model('Choose the right bars before you calculate',
    table('Snowfall: make the groups named in the question', ['Question', 'First group', 'Second group', 'Check'], [
      ['Compare two pairs', 'February + March', 'November + December', 'Subtract the two sums: 10 inches.'],
      ['Find a pair equal to February', 'January + March', 'February', 'The totals match.'],
      ['Check Yasmin’s answer', 'December + March', 'February', 'The pair is not the one that matches.']
    ]),
    note('Bike-color graph', 'A scale of 3 means one tick step stands for 3 votes. Count 0, 3, 6, 9 and keep the spaces equal.')),
  '19-s5-final-journal': keep('Explain how a scale fits the question',
    table('Journal: 10 votes per mark', ['Votes in a category', 'Steps from zero'], [['20', '2'], ['10', '1'], ['50', '5'], ['30', '3']]),
    note('Use a key for the inverse question', 'Cloudberries: if one symbol means 2 cups, divide 10 cups by 2 to draw 5 symbols. To check, multiply those 5 symbols by 2 cups each.'))
};

export function weeklyTeachingFor(activityKey: string, source: ProblemVisualSpec): ProblemVisualSpec | undefined {
  const key = activityKey.match(/^v1-u3-l((?:15|17|19)-s.+)$/)?.[1];
  const entry = key && teaching[key];
  return entry ? { ...source, title: entry.title, sections: entry.build(source.sections) } : undefined;
}
