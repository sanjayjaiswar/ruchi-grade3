type TileModel = [label: string, across: number, down: number];
type Example = {
  title: string; unit: string; squares: string; models: TileModel[];
  prompt: string; insight: string; mode?: 'hidden' | 'compare' | 'subtract' | 'side';
};
type Activity = { focus: string; examples: Example[]; practice: [prompt: string, answer: number, hint: string, explanation: string] };
export const AREA_ACTIVITIES: Record<string, Activity> = {
  'v1-u3-l15-s1-try-connect': {
    focus: 'Count what you can see, then use equal rows to find the whole area.',
    examples: [{title:'The covered garden',unit:'unit',squares:'square units',models:[['Garden',5,3]],mode:'hidden',prompt:'Point to one full row and one full column. What can you tell even before you uncover the middle?',insight:'The missing tiles are still inside the rectangle. Every row has 5 tiles, so 3 equal rows cover 15 square units.'}],
    practice:['A rectangular mosaic has 4 rows with 6 tiles in each row. How many square tiles cover it?',24,'Count by sixes four times.','6 + 6 + 6 + 6 = 24 tiles, the same as 4 × 6.'],
  },
  'v1-u3-l15-s1-prepare-practice': {
    focus:'See how skip-counting and multiplying count exactly the same tiles.',
    examples:[
      {title:'Skip-count by fours',unit:'unit',squares:'square units',models:[['Rectangle',4,3]],prompt:'Add one row at a time. What numbers do you say?',insight:'4, 8, 12 counts the running total. Multiplying 3 groups of 4 gets there in one step.'},
      {title:'Count by columns',unit:'unit',squares:'square units',models:[['Apartment model',4,5]],prompt:'What if you count down the columns instead of across the rows?',insight:'Four columns of 5 and five rows of 4 both cover the same 20 square units.'},
    ],
    practice:['A rectangle has 5 rows of 3 tiles. What is its area in square units?',15,'Add 3 for every row.','5 × 3 = 15 square units. Counting 3 columns of 5 also gives 15.'],
  },
  'v1-u3-l15-s2-try-model': {
    focus:'Length and width tell you how many unit squares fit across and down.',
    examples:[{title:'From centimeters to square centimeters',unit:'cm',squares:'square centimeters',models:[['Rectangle',4,2]],prompt:'Why does a side say centimeters but the inside says square centimeters?',insight:'A side measures one direction. Each tile covers a 1 cm by 1 cm square, so 2 rows of 4 cover 8 square centimeters.'}],
    practice:['A card is 6 cm wide across and 3 cm tall. What is its area in square centimeters?',18,'How many 1 cm squares fit in each of the 3 rows?','3 rows of 6 give 3 × 6 = 18 square centimeters.'],
  },
  'v1-u3-l15-s2-connect-apply': {
    focus:'Use the same rectangle model whether the missing number is the area or a side.',
    examples:[
      {title:'A square is a rectangle',unit:'unit',squares:'square units',models:[['Square',3,3]],prompt:'Which two dimensions are the same?',insight:'A 3-by-3 square has 3 equal rows of 3. The area is 9 square units, not 6.'},
      {title:'Find the missing width',unit:'cm',squares:'square centimeters',models:[['Rectangle',5,2]],mode:'side',prompt:'You know the rectangle covers 10 square centimeters. With 5 tiles in each row, how many rows fit?',insight:'10 ÷ 5 = 2 rows. The missing side is 2 cm, a length, not 2 square centimeters.'},
      {title:'A fabric rectangle',unit:'in',squares:'square inches',models:[['Fabric',8,6]],prompt:'If each row has 8 tiles, where do you see the 6 in the diagram?',insight:'The 6 tells how many rows. A row of 8 repeated 6 times covers 48 square inches.'},
    ],
    practice:['A picture covers 24 square inches. One side is 6 inches. How many inches is the other side?',4,'What number times 6 gives 24?','24 ÷ 6 = 4 inches. The answer is a side length.'],
  },
  'v1-u3-l15-s2-practice': {
    focus:'Build a rectangle that meets an area goal instead of guessing the missing side.',
    examples:[{title:'Make an area larger than 50',unit:'unit',squares:'square units',models:[['8 rows of 6',6,8],['9 rows of 6',6,9]],mode:'compare',prompt:'Predict whether 8 rows of 6 are enough. What does adding one row change?',insight:'8 rows give 48; one more row adds 6 for a total of 54. A height of 9 works, but it is not the only possible answer.'}],
    practice:['A rectangle has 7 tiles in each row and covers 42 square units. How many rows are there?',6,'Try 7 × ? = 42.','42 ÷ 7 = 6 rows.'],
  },
  'v1-u3-l15-s3-compare-paintings': {
    focus:'Compare the number of squares covered, not just the longest side.',
    examples:[{title:'Which painting covers more?',unit:'in',squares:'square inches',models:[['Square painting',9,9],['Rectangular painting',10,8]],mode:'compare',prompt:'The rectangle is longer. Does that guarantee it covers more? Predict before comparing.',insight:'The square covers 81 square inches and the rectangle covers 80. A longer side alone does not determine area.'}],
    practice:['One poster is 6 by 6 inches. Another is 8 by 4 inches. How many more square inches does the larger poster cover?',4,'Multiply each pair of sides, then subtract.','36 − 32 = 4 square inches. The square poster is larger.'],
  },
  'v1-u3-l15-s3-connect-apply': {
    focus:'Two rectangles can have different side lengths and cover the same area.',
    examples:[{title:'Same area, different shapes',unit:'unit',squares:'square units',models:[['Long rectangle',9,2],['Shorter rectangle',6,3]],mode:'compare',prompt:'Could you rearrange the tiles without adding or removing any?',insight:'9 × 2 and 6 × 3 both give 18. The shape can change while the amount of space covered stays the same.'}],
    practice:['One rectangle is 8 by 3 units. Another has the same area and is 6 units across. How many units down is it?',4,'Find the total tiles first, then split them into rows of 6.','8 × 3 = 24 square units; 24 ÷ 6 = 4 units down.'],
  },
  'v1-u3-l15-s3-practice': {
    focus:'For space left uncovered, find the whole area and subtract the covered part.',
    examples:[
      {title:'Compare two rugs',unit:'ft',squares:'square feet',models:[['Rectangular rug',5,3],['Square rug',4,4]],mode:'compare',prompt:'Which covers more floor? Make a guess and explain it.',insight:'The square rug covers 16 square feet, one more than the 15-square-foot rectangle.'},
      {title:'Show the wall around a flag',unit:'ft',squares:'square feet',models:[['Whole wall',10,10],['Flag',8,5]],mode:'subtract',prompt:'Which tiles should count as visible wall, and which should you leave out?',insight:'Start with 100 wall squares. The flag covers 40 of them, so 100 − 40 = 60 square feet are visible.'},
    ],
    practice:['A 7-by-6-foot wall has a 4-by-3-foot poster. How many square feet of wall are uncovered?',30,'Find the wall area and the poster area separately.','42 − 12 = 30 square feet remain uncovered.'],
  },
  'v1-u3-l15-s4-problems-1-3': {
    focus:'Name the dimensions, explain why you multiply, then label the area.',
    examples:[
      {title:'Carpet for a room',unit:'ft',squares:'square feet',models:[['Room',9,8]],prompt:'Imagine one foot-square of carpet. How many fit across? How many rows fill the room?',insight:'Eight rows of nine cover 72 square feet. The answer tells how much carpet covers the floor, not how far it is around the room.'},
      {title:'A square court',unit:'ft',squares:'square feet',models:[['Court',5,5]],prompt:'If one side of a square is 5 feet, how do you know the other dimension?',insight:'Five rows with five tiles each give 5 + 5 + 5 + 5 + 5 = 25 square feet.'},
      {title:'Is there enough soil?',unit:'yd',squares:'square yards',models:[['Garden',4,3]],prompt:'The soil can cover 14 square yards. How much ground needs to be covered?',insight:'The garden needs 12 square yards of coverage, so 14 is enough, with 2 square yards of coverage to spare.'},
      {title:'Why adding the sides does not work',unit:'m',squares:'square meters',models:[['Rectangle',7,5]],prompt:'7 + 5 adds two side lengths. Does it count every tile inside?',insight:'No: 7 + 5 measures only two sides together. Five rows of 7 cover 35 square meters.'},
    ],
    practice:['A reading mat is 7 feet by 6 feet. A friend says its area is 13. What is the correct area in square feet?',42,'13 is 7 + 6. Count 6 rows with 7 tiles each instead.','7 × 6 = 42 square feet. Adding 7 + 6 does not count the tiles inside.'],
  },
  'v1-u3-l15-s4-problems-4-journal': {
    focus:'Check factor pairs and use the total area to find a missing dimension.',
    examples:[
      {title:'Two ways to make 24',unit:'yd',squares:'square yards',models:[['6 by 4',6,4],['8 by 3',8,3]],mode:'compare',prompt:'Before revealing, explain how you would test whether both dimensions work.',insight:'Both pairs make 24 square yards. Different dimensions can be correct when their products match the target.'},
      {title:'Find the quilt’s missing side',unit:'unit',squares:'squares',models:[['Quilt',9,5]],mode:'side',prompt:'A quilt has 45 squares and each row has 9. How many rows are needed?',insight:'45 ÷ 9 = 5. The quilt is 5 squares wide. Check by multiplying 9 × 5.'},
    ],
    practice:['A tiled rectangle covers 36 square feet and is 9 feet across. How many feet is the other side?',4,'What times 9 equals 36?','36 ÷ 9 = 4 feet. Check: 9 × 4 = 36 square feet.'],
  },
};

const newExample = (title: string, across: number, down: number, unit: string, squares: string, prompt: string, insight: string): Example =>
  ({title,unit,squares,models:[[title,across,down]],prompt,insight});

/** Printed Worktext page selects a teaching starting point without replacing the official page. */
export const AREA_PAGE_SUPPORT: Record<number,{ cue:string; start?:number; extras?:Example[] }> = {
  327:{cue:'Try It: Use the visible row and column to predict the hidden tiles.'},
  328:{cue:'Connect It: Count by rows, then by columns. Explain why the total stays the same.'},
  329:{cue:'Prepare: Point to the four squares in one group and count the group three times.'},
  330:{cue:'Practice: Find the missing squares by extending all the rows and columns.',start:1},
  331:{cue:'Try It: What does each side length tell you about the tiles that fit?'},
  332:{cue:'Model It: Point to one 1-by-1 square, then to one full row.'},
  333:{cue:'Connect It: Explain what each factor counts. Compare equal sides in a square.'},
  334:{cue:'Apply It: Know the area and one side? Find the missing factor. Then try the fabric example.',start:1},
  335:{cue:'Practice: Multiply two dimensions to find the covered area.',extras:[newExample('Seven by six',7,6,'unit','square units','How many rows? How many squares in each row?','Six groups of seven cover 42 square units.')]},
  336:{cue:'Practice: Try a side length, check the area, then adjust one row at a time.'},
  337:{cue:'Try It: Predict which painting covers more before calculating.'},
  338:{cue:'Model It: Compare tile counts on the same square-inch scale.'},
  339:{cue:'Connect It: Compare what the dimensions and the areas each tell you.'},
  340:{cue:'Apply It: Use a picture to check an area calculation or an equal-area claim.',extras:[newExample('Area of the table',9,5,'ft','square feet','Which number counts feet across, and which counts rows of foot-squares?','Five rows of nine cover 45 square feet.'),newExample('Area of the photo',7,5,'in','square inches','What unit is one tile in this picture?','Each tile is one square inch. Five rows of seven cover 35 square inches.')]},
  341:{cue:'Practice: Compare the two rugs by total area, not by longest side.'},
  342:{cue:'Practice: Find the whole wall, then subtract the part it no longer shows.',start:1},
  343:{cue:'Example and Problem 1: Point to one square foot, then find the area of the room and court.'},
  344:{cue:'Problems 2–3: Compare needed coverage with what is available, then explain why adding sides is wrong.',start:2},
  345:{cue:'Start with the tiled wall. Then look for a rectangle that covers 12 square feet.',extras:[
    newExample('Tile the bathroom wall',7,6,'ft','square feet','Each tile here represents one square foot. How many fit across? How many rows fill the wall?','Six rows of seven cover 42 square feet. The sides tell how many tiles fit in each direction.'),
    newExample('Find the 12-square-foot rectangle',6,2,'ft','square feet','How could you prove that this rectangle covers exactly 12 square feet?','Two rows of six cover 12 square feet. You can also count the same tiles by columns.'),
  ]},
  346:{cue:'Test factor pairs, use the quilt’s total to find a side, then draw and label your own rectangle.'},
};
