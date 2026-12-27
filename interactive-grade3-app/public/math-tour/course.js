export const worlds = [
  [
    'Numbers',
    1,
    '#66d8ff',
    'We start with numbers. In three hundred eighty-four, the eight means eight tens. That clue helps us round, add and subtract.',
  ],
  [
    'Equal groups',
    4,
    '#ffbc66',
    'Instead of counting one thing at a time, we can count equal groups. That gives us multiplication. Sharing takes us back to division.',
  ],
  [
    'Area',
    14,
    '#5ee8bf',
    'Now put those rows on a rug. Every square covers a patch of fabric. Counting the squares tells us the area.',
  ],
  [
    'Stories & graphs',
    17,
    '#ff91b6',
    'Suppose one basketball in a graph stands for two points. How many points would five basketballs mean?',
  ],
  [
    'Fractions',
    20,
    '#b7a1ff',
    'We counted whole groups. What if we need less than one whole? Cut it into equal parts, and we get fractions.',
  ],
  [
    'Measurement',
    26,
    '#ffe462',
    'Those equal spaces on a number line also appear on a ruler. Watch how we use units to measure length, time, volume and mass.',
  ],
  [
    'Shapes',
    30,
    '#95e571',
    'Finally, trace the edge of a shape, then look inside. Can you spot the difference between perimeter and area?',
  ],
];
// Four narrated moments per lesson. The final section is a new, optional transfer question.
export const chapters = `
Rounding numbers|See the three hundreds, eight tens and four ones? Where would 384 land between two tens?|384|Start at 380. Count four little steps to reach 384.|380 + 4 = 384|Halfway to 390 is 385. We haven’t reached it yet, so we round down to 380.|380   ·   385   ·   390|Now zoom out. Between three hundred and four hundred, which is closer? This time we round up to 400.|Nearest hundred = 400|Round 384 to the nearest hundred.|300;380;400|2|Find the halfway point between 300 and 400. Is 384 above it?
Two playlists|Daren has 147 songs and Rosa has 212 different songs. How many altogether?|147 + 212|Line up the ones. Seven ones and two ones make nine ones.|7 + 2 = 9|In the tens place, four tens and one ten make five tens.|40 + 10 = 50|One hundred plus two hundred makes three hundred. Read the columns together. They have 359 songs.|147 + 212 = 359|How many songs altogether if Rosa adds ten more?|360;369;459|1|Add one ten to the five tens. Keep the ones and hundreds.
Beads left over|Jasmine starts with 475 beads. She uses 134 for a necklace. How many stay in the bag?|475 − 134|Take away four ones from five ones. One bead stays.|5 − 4 = 1|Now take away three tens from seven tens. Four tens stay.|70 − 30 = 40|Four hundreds take away one hundred leaves three hundreds. That makes 341 beads.|475 − 134 = 341|Which addition checks our answer?|341 + 134;475 + 134;341 + 475|0|Put the beads from the necklace back into the bag.
Kites in pairs|Look up! Three teams are flying kites. Can you spot a pair for each team?|3 teams|Each pair has two kites. The groups are equal, so we can count by twos.|2   ·   4   ·   6|Add the size of each group. Two plus two plus two makes six.|2 + 2 + 2 = 6|Three groups of two gives us a shortcut. Say it with me. Three times two is six.|3 × 2 = 6|One more pair takes off. How many kites now?|7;8;12|1|A pair brings two more kites.
Count by tens|Jade spots six crabs. Each crab has ten legs. How can we count them quickly?|6 crabs|Count ten for every crab. Ten, twenty, thirty.|10   ·   20   ·   30|Keep going. Forty, fifty, sixty. Six equal jumps of ten land on sixty.|40   ·   50   ·   60|Six times ten is sixty. The same idea works with groups of five or two. An empty group adds zero.|6 × 10 = 60|How many shells in six groups of five?|11;30;60|1|Five is half of ten. Try half as many shells as legs.
Split a row|Six meals come with three pupusas each. Picture one row for every meal.|6 × 3|Find a fact you know. Two in each row makes twelve.|6 × 2 = 12|The last column has one more in every row. That adds six.|6 × 1 = 6|Put the columns together. Twelve plus six makes eighteen pupusas.|12 + 6 = 18|How many with four in each of six rows?|20;24;28|1|Add one more column of six to eighteen.
Two ways to make 42|A six by seven array can look like a lot of dots. Where could we split it?|6 × 7|Try five columns and two columns. Thirty dots plus twelve dots makes forty-two.|30 + 12 = 42|Now split across the rows instead. Three rows of seven make twenty-one.|3 × 7 = 21|Double twenty-one. We changed the cut, and every dot is still here.|21 + 21 = 42|Which sum also makes six rows of seven?|35 + 7;35 + 6;30 + 7|0|Start with five rows of seven. Add the last row.
Turn the array|Jess sells two bags with three ears of corn in each bag.|2 groups of 3|Lay out the corn in two rows. Count three in each row.|2 × 3 = 6|Turn the arrangement. Now you see three rows with two in each, like the bags her dad sells.|3 × 2 = 6|The order changed. The total stayed six. Switching the two factors keeps the same product.|2 × 3 = 3 × 2|Which gives the same total as 4 × 5?|5 + 4;5 × 4;5 × 5|1|Turn four rows of five and count the new rows.
Stacks of books|There are four stacks of twenty books. Can we count tens instead of single books?|4 × 20|Each stack holds two bundles of ten.|20 = 2 tens|Four stacks with two tens each make eight tens.|4 × 2 tens = 8 tens|Eight tens means eighty books. The zero holds the ones place.|4 × 20 = 80|How many books in three stacks of twenty?|6;23;60|2|Count two tens three times.
Share the slices|Ashur has eight cheese slices and two plates. Each plate needs the same share.|8 slices|Give one slice to each plate. Keep giving both plates one at a time.|2 equal groups|Count just one plate. There are four slices on each, with none left over.|8 ÷ 2 = 4|Now change the question. If each plate holds four slices, how many plates will eight fill? Two.|8 ÷ 4 = 2|Twelve slices shared equally on two plates. How many on each?|4;6;10|1|Imagine giving the plates one slice each until you use all twelve.
One picture, two questions|Place three pennies in a row. Make four rows just like it.|4 rows of 3|Ask how many in all. Four times three gives twelve pennies.|4 × 3 = 12|Start with twelve. If there are four rows, how many are in each? Three.|12 ÷ 4 = 3|If there are three pennies in each row, we can find the number of rows, too.|12 ÷ 3 = 4|Which fact checks 12 ÷ 3 = 4?|3 + 4 = 7;4 × 3 = 12;4 × 4 = 16|1|Multiply the number of rows by the number in each row.
Find the missing factor|A coach divides twenty-four balls evenly among three bags. How many in each?|24 ÷ 3 = ?|Ask a multiplication question. Three equal groups of what make twenty-four?|3 × ? = 24|Try eight in every bag. Count eight, sixteen, twenty-four.|3 × 8 = 24|So each bag holds eight balls. A multiplication fact helped solve division.|24 ÷ 3 = 8|How many balls per bag if we share 24 equally among 8 bags?|3;6;8|0|Use the same three numbers. Which number is missing?
Find the rule|Watch the pattern. Clip, clip, bead. Which part repeats?|Clip · clip · bead|Give each object a position. The first bead sits in spot three.|3|Two more clips and a bead put the next bead in spot six. Then comes nine.|3   ·   6   ·   9|The positions go up by three. The next bead will sit in spot twelve.|9 + 3 = 12|After spot 12, where will the next bead go?|13;14;15|2|Move forward by a whole repeating group.
Cover a rug|Imagine spreading a rug across a room. How much space does the rug cover?|Area is the space inside|Choose one square tile as the unit. Place three tiles across the top of the rug.|1 square unit per tile|Slide a second row underneath. Check the corners. Do you see any gaps or overlaps?|3 + 3|Six equal tiles cover this rug. Its area is six square units.|6 square units|What would a gap between tiles do?|Miss some area;Count twice;Change the rug|0|Look for floor space inside the rug that has no tile.
The hidden garden|Paint spilled on Dakota’s garden drawing. Can we find the area even with some squares hidden?|Look along the edges|The top tells us there are five columns.|5 columns|The side tells us there are three rows. Imagine five squares in each row.|3 rows of 5|Three times five is fifteen. Every hidden square is part of a row.|15 square units|Add one more row of five. What is the new area?|16;18;20|2|The extra row covers five more square units.
Posters on a wall|Two festival posters touch along an edge. How much wall do they cover together?|Two rectangles|Noma’s poster measures three feet by two feet. That covers six square feet.|3 × 2 = 6|Jordan’s poster measures three feet by one foot. That adds three square feet.|3 × 1 = 3|They do not overlap. We can add their areas to get nine square feet.|6 + 3 = 9 square feet|A third poster covers two more square feet. What is the total area?|9;11;18|1|Add only the new area to the nine square feet.
Tell an array story|An array can tell different stories. Imagine five shelves of baseballs.|5 shelves|Each shelf has eight balls. If we need the total, we multiply.|5 × 8 = 40|Now we know there are forty balls and five shelves. How many go on each shelf?|40 ÷ 5 = ?|We divide because the total is known and the size of each group is missing. Eight on each shelf.|40 ÷ 5 = 8|Forty balls, eight per box. How many boxes?|5;8;32|0|Find how many groups of eight make forty.
A shirt delivery|A store already has 438 shirts. A delivery brings four colors with eight shirts of each color.|438 in the store|First find how many arrived. Four groups of eight make thirty-two shirts.|4 × 8 = 32|Now combine the delivery with the shirts in the store. Which number do we add to 438?|438 + 32|There are 470 shirts. A quick estimate of 440 plus 30 agrees with our answer.|438 + 32 = 470|What does the 32 stand for?|All shirts;New shirts;Shirts per color|1|It is the result of counting all four new groups together.
Pictures become bars|Before you count, look at the key. One basketball stands for two points. What does that tell you about Gil’s score?|1 picture = 2 points|Gil has five pictures. Count by twos. Two, four, six, eight, ten.|5 × 2 = 10|Watch the pictures turn into bars. Each step on the scale still counts two points.|2 points per step|Gil has ten points and Max has eight. One extra picture means two more points.|10 − 8 = 2 points|Ode has three basketball pictures. How many points?|3;5;6|2|Count three jumps of two.
Equal parts of a whole|What makes a third? Look at these two wholes. Each has three pieces.|Look at the size of each piece|Three pieces alone are not enough. They need to have equal area.|3 equal parts|Shade one of the three equal parts. The bottom number names how many equal parts make one whole.|1/3   ·   one third|The top number counts the parts we chose. Shade a second third and we have two thirds.|1/3 + 1/3 = 2/3|How many thirds fill the whole?|2;3;4|1|Use all three equal pieces, including the last unshaded one.
Fractions have a place|On a number line, the distance from zero to one is one whole.|0 to 1|Cut that distance into four equal steps. Count the spaces between marks.|4 equal steps|Take one step. That is one fourth. Take two more. Where are you now?|1/4   ·   2/4   ·   3/4|One last step reaches one whole. Four fourths and one are the same point.|4/4 = 1|Which point is halfway from 0 to 1?|1/4;2/4;3/4|1|Half of the four equal steps will take you there.
Two names, one amount|Take two circles of exactly the same size. Shade half of the first circle.|1/2|Divide the second circle into four equal parts. Shade two.|2/4|Compare the shaded areas. They cover the same amount of each whole.|1/2 = 2/4|Both fractions land at the very same spot on a number line. We call them equivalent.|Halfway to 1|Which other fraction names half?|1/4;2/3;3/6|2|If there are six equal parts, find half of six.
A new cut|Tara’s family puts parsley on half a pan of food. Remember where the parsley ends.|1/2 of the pan|Make a new cut across both halves. Now there are four equal parts.|4 equal pieces|The parsley is on two pieces. We changed the size of each piece, but kept all of the food.|2 of 4 pieces|Cut each piece in half again. Four eighths covers the very same part of the pan.|1/2 = 2/4 = 4/8|How many eighths have no parsley?|2;4;6|1|Half of the eight pieces are plain.
Compare the pieces|Start with two equal squares. Cut both into fourths so each piece is the same size.|Same whole, same parts|Shade one fourth here and two fourths there. Which amount is greater?|1/4 < 2/4|Now compare one half with one fourth. This time we take just one piece from each whole.|1/2   and   1/4|Halves are bigger pieces than fourths of the same whole. Think about the size and the count.|1/2 > 1/4|Which is greater for the same whole?|1/3;1/6;Equal|0|Fewer equal cuts give you bigger pieces.
Compare the juice|Dario and Imani have matching cups. Both are marked in sixths.|6 equal parts|Dario’s juice fills four sixths. Imani’s fills five sixths.|4/6   and   5/6|Imani has one more sixth. The open end of the comparison sign faces the larger amount.|4/6 < 5/6|Read from left to right. Four sixths is less than five sixths. Starting with Imani reverses the sign.|5/6 > 4/6|Choose the sign for 3/6 and 5/6.|>;=;<|2|The open end faces five sixths.
From ruler to line plot|Amber measures green beans. Line each one up with zero on the ruler.|Measure in inches|Read each length to the nearest inch. Four, three, five, four and five.|4   3   5   4   5|Put one mark above the matching number for each bean. Stack equal lengths.|One mark per bean|One bean measures three inches. Two measure four inches, and two measure five inches. Can you find all five marks?|1 + 2 + 2 = 5 beans|How many beans are at least four inches long?|2;3;4|2|Count all the marks at four and at five.
Read the clock|Look at the clock at breakfast. The short hand has passed eight, but has not reached nine.|It is after 8|Follow the long hand. Count five minutes at each big mark until you get to six.|6 × 5 = 30 minutes|Go two more small marks. Each one is one minute.|30 + 2 = 32 minutes|Rico’s clock shows eight thirty-two. To find a later time, count on from here.|8:32|What time is ten minutes later?|8:22;8:42;9:32|1|The minute hand moves forward by ten little marks.
Fill the bucket|Could a ruler tell you how much water fits in this bucket? Which tool would you pick?|Choose a unit|A ruler measures length. Use the cup to measure liquid volume. Fill it to the same line every time.|1 liter|Pour the water into the bucket. Record one mark for each full cup you pour.|One mark per full cup|Repeat until the bucket is full. Count the liters and include any part of a cup at the end.|How many liters?|Which container holds more than one liter?|Tablespoon;Bathtub;Eye dropper|1|Picture pouring a full liter into each container. Which would have room for more?
Balance the scale|A paper clip has a mass of about one gram. How could we estimate the mass of glasses?|1 clip ≈ 1 gram|Set the glasses on one side of a balance. Add clips to the other side.|Compare the two sides|Keep adding clips until the arms are level. Now both sides have the same mass.|Look for balance|Count the clips when the scale balances. That count tells us about how many grams the glasses weigh.|Clip count ≈ mass in grams|When should you count the clips?|Left side down;Both sides level;Right side down|1|Look for the position where both sides have the same mass.
Shape detectives|Look at each shape. The sides meet to form angles. How could we sort the shapes?|Look for straight sides|Trace the triangle. Three sides meet at three corners.|3 sides   ·   3 angles|These other shapes have four sides. Turning a shape leaves the number of sides unchanged.|4 sides   ·   4 angles|Look closer. Some sides match in length. Some corners are square. We can sort by those features too.|Sides, lengths and angles|A triangle turns upside down. How many angles now?|2;3;4|1|The corners move with the shape.
Four-sided families|A rhombus and a rectangle both have four sides. Both belong to the quadrilateral family.|4 straight sides|Trace the rhombus. Its four sides are the same length.|4 equal sides|Look at the rectangle. Each corner is a right angle, like the corner of a book.|4 right angles|A square has both features. It belongs to both families at once.|A square fits both|Which shape must have four right angles?|Any rhombus;A rectangle;A triangle|1|Look for the four little square corners.
Around or inside?|Kala’s class marches around a soccer field. Are we measuring the grass or the boundary?|Perimeter follows the edge|Follow the top and right sides. Sixty yards plus forty yards takes us halfway around.|60 + 40 = 100 yards|The two remaining sides add another hundred yards. We are back where we started.|100 + 100 = 200 yards|That distance is perimeter. To measure the grass inside, we would cover it with square units and find area.|Around = 200 yards|What unit measures the area of the grass?|Yards;Square yards;Minutes|1|Think about covering the grass with square tiles.
Many ways to make half|Can you split the same square into two equal areas in different ways?|One whole square|Cut straight down the middle. Shade one of the two equal rectangles.|1 of 2 equal parts|Now cut from corner to corner instead. Two matching triangles cover the same whole.|Two equal triangles|Either shaded part is one half. Area helps us see why different shapes can show the same fraction.|1/2 = 1/2|Divide the square into four equal areas. What is one part?|1/2;1/3;1/4|2|The bottom number counts all the equal parts.
`
  .trim()
  .split('\n')
  .map((line, i) => {
    const [title, a, A, b, B, c, C, d, D, q, opts, index, hint] = line.split('|');
    if (!hint) throw Error('Missing lesson ' + (i + 1));
    return {
      n: i + 1,
      title,
      lines: [a, b, c, d],
      labels: [A, B, C, D],
      q,
      opts: opts.split(';'),
      index: +index,
      hint,
      world: worlds.findLastIndex((w) => w[1] <= i + 1),
    };
  });
