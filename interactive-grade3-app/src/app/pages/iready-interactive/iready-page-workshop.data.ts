export interface PageExercise {
  label: string;
  title: string;
  look: string;
  move: string;
  explain: string;
  story: string;
  unit: 'in' | 'cm' | 'm' | 'ft';
  maps: readonly (readonly string[])[];
  partNames?: readonly string[];
  countTiles?: boolean;
}
interface WorkshopPage { title: string; viewer: number; reader: number; exercises: readonly PageExercise[]; }
const repeat = (row: string, times: number) => Array<string>(times).fill(row);
const lupeTall = ['AAB','AAB','AA.','AA.'];
const lupeWide = ['AAA','AAA','BB.','BB.'];
const sam = ['AAA..','BBBBB','BBBBB'];
const carla = ['AAA..','AAABB','AAABB'];
const grayWhite = ['AA.','AA.','AA.','AAB','AAB'];
const shapeA = ['.AAA.','.AAA.','BBBBB','BBBBB'];
const shapeB = ['.AAA.','.AAA.','BAAAC','BAAAC'];
const lastTall = [...repeat('AAA.....',4),...repeat('AAABBBBB',4)];
const lastWide = [...repeat('AAA.....',4),...repeat('BBBBBBBB',4)];
// i-Ready Classroom Mathematics Grade 3, Volume 1, Lesson 16, Session 3.
// Printed pages 359–364, Student viewer 371–376, Teacher Guide reader 568–573.
// Original narration and interactive diagrams; math checked against both editions.
export const PAGE_WORKSHOPS: Readonly<Record<number, WorkshopPage | undefined>> = {
  359: {title:'Try It: Lupe’s tiles',viewer:371,reader:568,exercises:[
    {label:'Try It', title:'Count Lupe’s shape', look:'Each little tile is one square inch. Where does the shape get narrower?', move:'Count the tiles in each row. Only count places covered by a tile.', explain:'The four rows have 3, 3, 2 and 2 tiles. The empty corner isn’t part of the shape.',story:'Pip brings tiles to the art table. Help Pip count each row without counting the empty corner.',unit:'in',maps:[lupeWide],countTiles:true},
  ]},
  360: {title:'Picture It and Model It',viewer:372,reader:569,exercises:[
    {label:'Picture It',title:'Number every tile',look:'Look for the first tile in each row.',move:'Follow the numbers across the rows. Every square gets one number.',explain:'The last tile is number 10. Each number stands for one square inch.',story:'Pip tags each tile from left to right so none gets counted twice.',unit:'in',maps:[lupeWide],countTiles:true},
    {label:'Model It',title:'Two ways to split Lupe’s shape',look:'Find the inside corner. A cut can go to the left or up.',move:'Switch cuts. Watch the colors change while the outline stays fixed.',explain:'The tall split gives 8 + 2. The wide split gives 6 + 4. Both cover the same 10 square inches.',story:'Pip and Jun disagree about where to draw the cut. Test both ideas on the very same tiles.',unit:'in',maps:[lupeTall,lupeWide]},
  ]},
  361: {title:'Connect It: Explain why the area stays the same',viewer:373,reader:570,exercises:[
    {label:'1a–b · Talk',title:'What changes when the cut moves?',look:'Look back at Lupe’s two cuts from p. 360.',move:'Switch cuts. Compare the number of rectangles, their sizes, and the outline.',explain:'Both use two rectangles. The rectangles have different sizes, but both cuts cover every original tile exactly once.',story:'Jun thinks the bigger blue piece means a bigger shape. Show Jun what stays the same.',unit:'in',maps:[lupeTall,lupeWide]},
    {label:'2 · Explain',title:'Give a reason that works for any shape',look:'The workbook doesn’t give measurements for Amari and Pablo. This picture reuses Lupe’s tiles to test their idea.',move:'Compare two cuts and check that each tile belongs to one rectangle in both.',explain:'Each cut covers the same shape with no gaps or overlaps, so the sums must agree. You don’t need to know the dimensions to explain why.',story:'Pip and Jun each find a different split. Can you convince both of them without relying on the numbers?',unit:'in',maps:[lupeTall,lupeWide]},
    {label:'3 · Reflect',title:'Which strategy helped you?',look:'Think about counting squares and multiplying the sides of rectangles.',move:'Try one cut, then use the other cut to check. Where do you see each factor?',explain:'One possible reflection: Multiplying the rows by the columns helped me count a whole rectangle at once. Adding the rectangles counted the whole shape.',story:'Pip is making a note for tomorrow. Tell Pip which strategy helped you and point to an example.',unit:'in',maps:[lupeTall,lupeWide]},
  ]},
  362: {title:'Apply It: Solve three new shapes',viewer:374,reader:571,exercises:[
    {label:'4 · Meters',title:'Split the 14-meter shape',look:'The left side is 10 m. The top is 14 m, and the bottom is 9 m.',move:'Split off the top-right 5 m by 4 m section, or make a top strip and a lower-left rectangle.',explain:'9 × 10 + 5 × 4 = 110 square meters. The other cut gives 14 × 4 + 9 × 6 = 110.',story:'Jun is laying out an outdoor space. Help Jun leave the missing corner clear.',unit:'m',maps:[[...repeat('AAAAAAAAABBBBB',4),...repeat('AAAAAAAAA.....',6)],[...repeat('AAAAAAAAAAAAAA',4),...repeat('BBBBBBBBB.....',6)]]},
    {label:'5 · Centimeters',title:'Find the area of the one-centimeter step',look:'The top is 7 cm wide and the bottom is 8 cm wide. The right-hand step is only 1 cm wide.',move:'Keep the 7 cm by 5 cm body together. The narrow strip is 1 cm by 3 cm.',explain:'35 + 3 = 38 square centimeters. The second cut gives 14 + 24 = 38.',story:'Pip is trimming a piece of craft paper. Show Pip which tiny strip to include.',unit:'cm',maps:[['AAAAAAA.','AAAAAAA.',...repeat('AAAAAAAB',3)],['AAAAAAA.','AAAAAAA.',...repeat('BBBBBBBB',3)]]},
    {label:'6 · Picnic table',title:'Count Opal’s five squares',look:'There is a middle square with four more around it. Each is 3 ft by 3 ft.',move:'Find the area of one square. Count all five squares, including the middle.',explain:'3 × 3 = 9 square feet per square. Five squares cover 45 square feet, not 15.',story:'Pip and Jun are making a picnic-table model. Check that they include the center when they count the seats and table space.',unit:'ft',maps:[[...repeat('...AAA...',3),...repeat('BBBCCCDDD',3),...repeat('...EEE...',3)]]},
  ]},
  363: {title:'Practice: Damita, Sam and Carla',viewer:375,reader:572,exercises:[
    {label:'Example',title:'Count tiles with Damita',look:'The top row is shorter than the two rows below it.',move:'Follow the numbering from the top row to the bottom.',explain:'3 + 5 + 5 = 13 square inches. Sam gets the same total by using rectangles.',story:'Pip follows Damita’s count. Jun tries to get the same answer without counting each tile.',unit:'in',maps:[sam],countTiles:true},
    {label:'1 · Outline',title:'Make Sam’s horizontal cut',look:'Find the line just under the short top row.',move:'Color the short row as one rectangle and the two long rows as the other.',explain:'Sam’s cut gives a 3-by-1 rectangle and a 5-by-2 rectangle, with no overlap.',story:'Jun wants to lift the short strip off the top. Show Jun where to draw the line.',unit:'in',maps:[sam]},
    {label:'2 · Multiply',title:'Find the area of each of Sam’s rectangles',look:'Read the width and height of each colored piece separately.',move:'Use columns × rows to count each piece.',explain:'3 × 1 = 3 square inches. 5 × 2 = 10 square inches.',story:'Pip writes a multiplication sentence for each color. Help Pip find both factors.',unit:'in',maps:[sam]},
    {label:'3 · Add',title:'Combine Sam’s two areas',look:'Start with the two areas from problem 2.',move:'Add the two numbers. Don’t add the side lengths.',explain:'3 + 10 = 13 square inches.',story:'Jun puts the pieces back together. How much space do they cover together?',unit:'in',maps:[sam]},
    {label:'4 · Carla’s cut',title:'Make a different cut and check the total',look:'Find the inside corner. Carla’s cut goes down, not across.',move:'Compare Carla’s vertical cut with Sam’s horizontal cut.',explain:'Carla’s pieces give 3 × 3 + 2 × 2 = 9 + 4 = 13 square inches. The total matches Sam’s.',story:'Pip tries Carla’s cut and gets different parts. Help Pip check whether the total really changed.',unit:'in',maps:[carla,sam]},
  ]},
  364: {title:'Practice: Solve and compare the cuts',viewer:376,reader:573,exercises:[
    {label:'5 · Parts',title:'Find the gray and white areas',look:'The gray rectangle is 2 in by 5 in. The white rectangle is 1 in by 2 in.',move:'Work out each rectangle’s area on its own.',explain:'Gray: 2 × 5 = 10 square inches. White: 1 × 2 = 2 square inches.',story:'Pip sorts two paper pieces. Find the area of the gray piece and the white piece before joining them.',unit:'in',maps:[grayWhite],partNames:['Gray rectangle','White rectangle']},
    {label:'6 · Total',title:'Join the gray and white rectangles',look:'Use the two areas from problem 5.',move:'Add both rectangles. The empty corner contributes nothing.',explain:'10 + 2 = 12 square inches.',story:'Jun joins both paper pieces. Check how much paper covers the table now.',unit:'in',maps:[grayWhite],partNames:['Gray rectangle','White rectangle']},
    {label:'7 · Shape A',title:'Make exactly two rectangles',look:'There’s a wide base and a narrower top, each 2 m high.',move:'Draw one horizontal cut across the step.',explain:'The top is 3 × 2 = 6 square meters. The base is 5 × 2 = 10. Total: 16 square meters.',story:'Pip gets just one cut. Help Pip find the cut that makes two rectangles.',unit:'m',maps:[shapeA]},
    {label:'8 · Shape B',title:'Make exactly three rectangles',look:'Shape B has the same outline as shape A. This time make three pieces.',move:'Cut down from both inside corners, making a tall center and two wings.',explain:'1 × 2 + 3 × 4 + 1 × 2 = 2 + 12 + 2 = 16 square meters. Same area as shape A.',story:'Jun gets two cuts. Help Jun make three pieces without changing the shape.',unit:'m',maps:[shapeB]},
    {label:'9 · Two ways',title:'Find two cuts for the 8-foot shape',look:'The left side and bottom are both 8 ft. The top is 3 ft and the bottom arm is 4 ft high.',move:'Split across to make an 8-by-4 base, then try a vertical cut with a full-height left strip.',explain:'3 × 4 + 8 × 4 = 44 square feet. The other cut gives 3 × 8 + 5 × 4 = 44.',story:'Pip draws a horizontal line and Jun draws a vertical one. Use the two totals to check each other’s work.',unit:'ft',maps:[lastWide,lastTall]},
  ]},
};
