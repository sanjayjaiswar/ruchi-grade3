// Original companion models checked against the printed Grade 3 Volume 1 worktext.
// Each entry is keyed to the individual worktext page, not its two-page activity.
export type Art = 'shirt' | 'caps' | 'beads' | 'paint' | 'money' | 'water' | 'plants' | 'apple' | 'elevator' | 'books' | 'stars' | 'bike' | 'surf' | 'ticket' | 'tools' | 'stairs' | 'park' | 'berry' | 'ballot' | 'jars';
type Tone = 'base' | 'add' | 'used' | 'unknown';
export type Part = readonly [amount: number, text: string, tone?: Tone, groups?: number];
export type Track = readonly [label: string, parts: readonly Part[]];
export interface Frame { action: string; clue: string; tracks: Track[]; equation?: string }
export interface CounterModel { first: number; extra: number; perGroup: number; object: 'apple' | 'stars' | 'paint' | 'jars'; rejoin?: boolean }
export interface Story { name: string; art: Art; frames: Frame[]; transfer?: string; counters?: CounterModel }
export interface Lesson18Visual { title: string; narration: string; stories: Story[] }

const q = (n: number, label?: string, tone: Tone = 'base', groups = 1): Part => [n, label ?? String(n), tone, groups];
const add = (n: number, label?: string, groups = 1) => q(n, label, 'add', groups);
const used = (n: number, label?: string) => q(n, label, 'used');
const ask = (n: number, label = '?') => q(n, label, 'unknown');
const row = (label: string, ...parts: Part[]): Track => [label, parts];
const f = (action: string, clue: string, tracks: Track[], equation?: string): Frame => ({action, clue, tracks, equation});
const s = (name: string, art: Art, frames: Frame[], transfer?: string): Story => ({name, art, frames, transfer});

function join(name: string, art: Art, start: Part, more: Part, groupSize: number, groupCount: number, place: string, unit: string): Story {
  const n = start[0] + more[0];
  const model = s(name, art, [
    f('Put the sets together', 'Count both sets. They are going into the same groups.', [row('Before grouping', start, more)]),
    f('Make equal groups', 'The whole amount from step 1 is what you divide. Keep every ' + unit + ' in the model.', [row('All together', q(n, n + ' ' + unit)), row(place, add(n, groupSize + ' in each', groupCount))], '(' + start[0] + ' + ' + more[0] + ') ÷ ' + groupSize + ' = ?'),
  ]);
  if (art === 'apple' || art === 'stars' || art === 'jars') model.counters = {first: start[0], extra: more[0], perGroup: groupSize, object: art};
  return model;
}

function share(name: string, art: Art, start: number, remove: number, count: number, unit: string, destination: string): Story {
  const left = start - remove;
  return s(name, art, [
    f('Find what is left', 'Take the ones that are gone out of the starting amount.', [row('Start with ' + start, q(left, 'Still here'), used(remove, remove + ' go'))]),
    f('Share the rest', 'Only the amount left gets shared. All ' + count + ' ' + destination + ' must get the same number.', [row('Left to share', q(left, left + ' ' + unit)), row(count + ' ' + destination, add(left, '? in each', count))], '(' + start + ' − ' + remove + ') ÷ ' + count + ' = ?'),
  ]);
}

function total(name: string, art: Art, start: Part, count: number, each: number, units: string, groupName: string): Story {
  const gathered = count * each;
  return s(name, art, [
    f('Count the equal groups', 'There are ' + count + ' ' + groupName + ' with ' + each + ' in each. Keep the old amount separate for now.', [row('Equal groups', add(gathered, each + ' in each', count)), row('Already there', start)]),
    f('Join old and new', 'Use the size of the new group as one part of the total.', [row('The full amount', start, add(gathered, gathered + ' ' + units))], start[0] + ' + (' + count + ' × ' + each + ') = ?'),
  ]);
}

function gap(name: string, art: Art, target: number, n: number, each: number, unit: string, groups: string): Story {
  const part = n * each;
  return s(name, art, [
    f('Find the known part', 'First find the value of ' + n + ' ' + groups + ' with ' + each + ' in each.', [row('Equal groups', add(part, each + ' each', n))]),
    f('Find the missing part', 'The known part and the missing part together must reach ' + target + ' ' + unit + '.', [row('Goal: ' + target, add(part, String(part)), ask(target - part, 'Still needed'))], '(' + n + ' × ' + each + ') + ? = ' + target),
  ]);
}

function near(name: string, art: Art, base: number, change: number, level: 10 | 100, unit: string, first: string, second: string): Story {
  const b = Math.round(base / level) * level, c = Math.round(Math.abs(change) / level) * level, sign = change < 0 ? '−' : '+';
  const exactBars = [row(first, q(base)), row(second, ...(change >= 0 ? [q(base), add(change, '+' + change)] : [q(base + change, 'Keep'), used(-change, '−' + (-change))]))];
  return s(name, art, [
    f('Compare the two amounts', 'Find ' + second.toLowerCase() + ' by changing ' + first.toLowerCase() + '. Then count both amounts.', exactBars, base + ' + (' + base + ' ' + sign + ' ' + Math.abs(change) + ') = ?'),
    f('Round to the nearest ' + (level === 10 ? 'ten' : 'hundred'), 'Keep the same add-or-subtract plan. Only the numbers change.', [row(first, q(b)), row(second, ...(change >= 0 ? [q(b), add(c, '+' + c)] : [q(b-c, String(b-c)), used(c, '−' + c)]))], b + ' + (' + b + ' ' + sign + ' ' + c + ') ≈ ' + (b + b + Math.sign(change)*c)),
    f('Check your exact answer', 'Compare your exact ' + unit + ' with the estimate. If they are far apart, check the operation inside the parentheses first.', exactBars),
  ]);
}

export const LESSON_18_VISUALS: Record<number, Lesson18Visual> = {
  399: {title:'Unpack a shirt delivery', narration:'Look for two things to find. Count the shirts in the delivery by making equal groups. Then add the delivery to the shirts that are already in the store.', stories:[
    total('The shirt delivery','shirt',q(438,'438 in stock'),4,8,'new shirts','colors'),
  ]},
  400: {title:'From the cap shop to the shelves', narration:'The sold caps cannot go on the shelves. Find the caps that are left, then share those caps equally. In one equation, put the subtraction inside parentheses.', stories:[
    share('Caps on five shelves','caps',45,20,5,'caps','shelves'),
  ]},
  401: {title:'Spot the two jobs', narration:'Ask yourself what you need to find first. The store cannot fill the racks until it knows how many suits are left. The first answer helps you solve the second step.', stories:[
    share('Suits on four racks','shirt',40,16,4,'suits','racks'),
  ]},
  402: {title:'Six colors, one bead collection', narration:'The new beads make six equal groups. Once you know how many beads arrived, add them to the old collection. Subtract the old amount from your total to check the size of the delivery.', stories:[
    total('Ade’s beads','beads',q(356,'356 originally'),6,9,'new beads','colors'),
  ]},
  404: {title:'Match the rows to the equations', narration:'Watch how the two sets become one. The letter C stands for all the cans. The rows show what happens when that same total is divided into groups of five.', stories:[
    {...s('From cans to rows','paint',[
      f('See the two sets', 'These two sets give the total that c stands for.', [row('All the paint cans',q(12,'12 from the box'),add(3,'3 on the table'))], '12 + 3 = c'),
      f('See the same total in rows', 'Nothing was added or lost. Each chunk is one row of five cans.', [row('Total c',q(15,'15 cans')), row('Rows',add(15,'5 cans per row',3))], 'c ÷ 5 = r'),
    ],'c'), counters: {first: 12, extra: 3, perGroup: 5, object: 'paint'}},
  ]},
  405: {title:'Pass the answer from one equation to the next', narration:'The letter C does not change its meaning. It is the answer to the addition and the number you start with in the division. To check your rows, multiply the number of rows by the cans in a row.', stories:[
    {...s('Follow c and check it','paint',[
      f('Find the total c', 'c names the whole set. The first equation tells where that total comes from.', [row('First equation',q(12,'12'),add(3,'+ 3')),row('Result',q(15,'15 cans = c'))], '12 + 3 = c'),
      f('Carry c into the next equation', 'In the second equation c is the starting amount, not a new number.', [row('Start with c',q(15,'15 cans = c')),row('Rows of 5',add(15,'5 in each row',3))], 'c ÷ 5 = r'),
      f('Check by multiplying', 'Put three rows of five back together. Did you get the same total c?', [row('3 rows of 5',add(15,'5 in each row',3)),row('Back to the total',q(15,'15 cans = c'))], '3 × 5 = 15'),
    ],'c'), counters: {first:12, extra:3, perGroup:5, object:'paint', rejoin:true}},
  ]},
  406: {title:'Pick the first step that fits the story', narration:'Equal groups do not always mean the same operation. For money and plants, you find the amount in a group. For water bottles, you share a whole. Read the labels to see what each number counts.', stories:[
    s('4 · Bills','money',[
      f('Count four five-dollar bills', 'The four bills are worth the same amount. Count by fives.',[row('4 bills',add(20,'$5 each',4))],'4 × 5 = 20'),
      f('Add the ten-dollar bill', 'Now combine the value of the four bills with the gift.',[row('Yasmin’s money',q(20,'$20 first'),add(10,'$10 gift'))],'20 + 10 = ?'),
    ]),
    s('5 · Jai alai bottles','water',[
      f('Share between teams', 'Split all 48 bottles into eight equal parts. Each part goes to one team.',[row('8 teams',add(48,'6 per team',8))], '48 ÷ 8 = 6'),
      f('Zoom in on one team', 'Split that team’s share into two equal parts, one for each player.',[row('One team’s share',q(6,'6 bottles')),row('Two players',add(6,'? per player',2))], '6 ÷ 2 = ?'),
    ]),
    s('6 · Vegetable plants','plants',[
      f('Fill a container', 'Each pack has 4 plants. Use two packs for one container.',[row('Two packs',add(8,'4 plants each',2))]),
      f('Fill the shelf', 'Repeat that same container ten times.',[row('Plants in one container',q(8,'8 plants')),row('10 containers',add(80,'8 in each',10))], '8 × 10 = ?'),
    ]),
  ]},
  407: {title:'Draw the apples in equal bags', narration:'The bags do not have to be all red or all green. They need six apples each. Check your answer by counting the groups and checking that all the apples were used.', stories:[
    join('Apples for the bags','apple',q(12,'12 red'),add(12,'12 green'),6,4,'Bags of 6','apples'),
  ]},
  408: {title:'See what leaving and adding change', narration:'For the elevators, start by counting the people in all four cars. For the potatoes, decide how many are in the new total before you find the bags.', stories:[
    s('6–8 · Elevators','elevator',[
      f('Fill four elevator cars', 'Each car holds 8 people in this story.',[row('4 elevators',add(32,'8 people per car',4))], '4 × 8 = 32'),
      f('Let ten people get off', 'The ten leave the total. The story does not say they all get off the same elevator.',[row('32 people',q(22,'Stay inside'),used(10,'10 get off'))], '32 − 10 = ?'),
    ]),
    s('9–10 · Potatoes','plants',[
      f('Move potatoes from boxes to bags', 'Group the same potatoes first by sixes, then by eights.',[row('4 boxes',q(24,'6 per box', 'base',4)),row('Bags',add(24,'8 per bag',3))]),
      f('Bring in 16 more', 'Keep all the old potatoes. How many additional bags of eight fit the new group?', [row('All potatoes',q(24,'24 before'),add(16,'16 more')),row('New bag count',add(40,'8 per bag',5))], '((4 × 6) + 16) ÷ 8 = ?'),
    ]),
  ]},
  409: {title:'Build the library fundraising meter', narration:'Track what the class raises during eight days. The goal is two hundred fifty dollars. The gap between the raised part and the goal tells what the class still needs.', stories:[
    gap('Library fundraiser','books',250,8,9,'dollars','days'),
  ]},
  410: {title:'Fold two steps into one equation', narration:'The parentheses tell you to find what the class raised first. The known part plus the missing part lines up exactly with the goal.', stories:[
    s('Build the goal tape','money',[
      f('Keep the daily amounts together', 'Eight daily contributions are one part of the goal; the gap is the other part.',[row('$250 goal',add(72,'$9 a day',8),ask(178,'m'))],'(8 × 9) + m = 250'),
      f('Replace the group with its value', 'Only the first part changes from eight groups to one known amount. The goal stays put.',[row('$250 goal',add(72,'$72 raised'),ask(178,'m still needed'))],'72 + m = 250'),
    ],'m'),
  ]},
  411: {title:'Close the gap, then check it', narration:'Once you know the amount raised, subtract it from the goal. To check, put your missing part back together with the amount raised.', stories:[
    s('Check the missing addend','books',[
      f('Find what is missing', 'Remove the $72 already raised from the full $250 goal.',[row('Full goal',used(72,'$72 raised'),ask(178,'m')),row('Gap',ask(178,'Your answer'))],'250 − 72 = m'),
      f('Put the parts back together', 'If the two parts fill the bar exactly, you have checked with addition.',[row('Check $250',add(72,'$72 raised'),q(178,'$178 more'))],'72 + 178 = 250'),
    ],'m'),
  ]},
  412: {title:'Find what belongs inside the parentheses', narration:'Group the numbers for the step that has to come first. Join the stars before making rows. For miles or savings, multiply the daily or weekly amount first.', stories:[
    join('4 · Paper stars','stars',q(24,'24 stars'),add(6,'6 more'),5,6,'Rows','stars'),
    total('5 · Bike miles','bike',q(176,'176 miles before'),7,9,'new miles','days'),
    gap('6 · Surfboard savings','surf',289,6,7,'dollars','weeks'),
  ]},
  413: {title:'Use a goal bar for what’s still needed', narration:'Each bar has a whole and two parts. Multiply to find the part you already have. Then compare it to the whole to find the missing amount.', stories:[
    gap('1 · Dinner tickets','ticket',50,7,4,'tickets','families'),
    gap('2 · Banner donations','money',95,5,6,'dollars','parents'),
  ]},
  414: {title:'Use the story to choose what comes next', narration:'In the leaf problem, find the bags used. For the paintbrushes, find what remains before dividing. In the puzzle story, join both types before finding the cost.', stories:[
    s('3 · Leaf bags','park',[
      f('Find bags used', 'There are four bags in each of eight yards.',[row('8 yards',add(32,'4 bags each',8))],'8 × 4 = 32'),
      f('Take used bags out', 'The whole box had 100 bags. Keep only the unused part.',[row('100 bags',used(32,'32 used'),ask(68,'Still left'))],'100 − (8 × 4) = ?'),
    ]),
    share('4 · Paintbrushes','tools',75,35,8,'brushes','students'),
    s('5 · Puzzle gift card','money',[
      f('Put both types together', 'All puzzles cost the same. Count the five number puzzles and the three word puzzles first.',[row('Puzzles',q(5,'5 number'),add(3,'3 word'))]),
      f('Spend the puzzle cost', 'At seven dollars each, the whole set costs $56. Compare it to the amount on the card.',[row('$60 gift card',used(56,'$56 cost'),ask(4,'?'))],'60 − ((5 + 3) × 7) = ?'),
    ]),
  ]},
  415: {title:'Climb two flights, then estimate', narration:'The second minute starts with the same number of steps as the first, plus twelve more. Make that amount first, then add the two minutes. Round to tens for a quick check.', stories:[
    near('Adela’s tower run','stairs',152,12,10,'steps','Minute 1','Minute 2'),
  ]},
  416: {title:'Try two different estimates', narration:'Rounding to hundreds gives four hundred. Rounding to tens keeps more detail and gives three hundred ten. Compare the two estimates against the exact total.', stories:[
    s('Tens or hundreds?','stairs',[
      f('Keep the exact relationship', 'The extra twelve belongs only to minute 2.',[row('Minute 1',q(152)),row('Minute 2',q(152),add(12,'+12'))],'152 + (152 + 12) = m'),
      f('Round each number to hundreds', '152 becomes 200, and 12 becomes 0. That changes how much the bars show.',[row('Minute 1',q(200)),row('Minute 2',q(200))],'200 + (200 + 0) = 400'),
      f('Round each number to tens', '152 becomes 150 and 12 becomes 10. This estimate keeps the extra part.',[row('Minute 1',q(150)),row('Minute 2',q(150),add(10,'+10'))],'150 + (150 + 10) = 310'),
      f('Compare to the exact count', 'Adela takes 316 steps. The estimate made with tens is closer in this problem.',[row('Exactly',q(316)),row('Estimate by tens',add(310)),row('Estimate by hundreds',used(400))]),
    ]),
  ]},
  417: {title:'Use an estimate before or after the exact answer', narration:'An estimate gives you a target before you calculate. It can also check your work afterward. What matters is using the right relationship between the two minutes.', stories:[
    s('Use the same check either way','stairs',[
      f('Estimate first', 'Think “about 310 steps” before finding the exact number.',[row('Estimate made with tens',add(310))],'150 + (150 + 10) ≈ 310'),
      f('Find the exact amount', 'Use the real counts to find 164 steps for minute 2, then add minute 1.',[row('Two minutes',q(152,'152'),add(164,'164'))],'152 + 164 = 316'),
      f('Compare after solving', '310 is only six steps away. That supports your answer, but does not prove every calculation is correct.',[row('Estimate',add(310)),row('Exact',q(316))]),
    ]),
  ]},
  418: {title:'Check three different two-step stories', narration:'Look for what changes in each story. Visitors are added, some earnings are given away, and books leave the store. Estimate with the same operations you used for the exact answer.', stories:[
    near('4 · Tulip farm','plants',222,65,10,'visitors','Last week','This week'),
    s('5 · Evan’s earnings','money',[
      f('Put both earnings together', 'The amount given and the $273 left are parts of the same total.', [row('Earnings',q(136,'$136'),add(215,'$215')),row('Where it went',q(273,'$273 left'),ask(78,'? given'))],'(136 + 215) − 273 = ?'),
      f('Check with friendly tens', 'Round each of the three original amounts to tens and keep the same operations.', [row('Estimated earnings',q(140,'$140'),add(220,'$220')),row('Estimated split',q(270,'$270 left'),add(90,'$90 given'))],'(140 + 220) − 270 ≈ 90'),
    ]),
    s('6 · Books sold after day one','books',[
      f('Take away the first day', 'After day one the remaining stock is 369 books. Not all of those books sell.', [row('650 books',used(281,'281 sold day 1'),q(369,'369 left'))]),
      f('Account for the last 43', 'The last 43 did not sell. Take those out of the 369, not out of first-day sales.', [row('After day 1',ask(326,'Later sales'),q(43,'43 left'))],'(650 − 281) − 43 = ?'),
      f('Check with tens', 'The estimate is just a check. The later sales should be near 330.',[row('Estimated books',used(280,'280 day 1'),add(330,'330 later'),q(40,'40 left'))],'(650 − 280) − 40 ≈ 330'),
    ]),
  ]},
  419: {title:'Compare Saturday and Sunday at the park', narration:'Sunday had more visitors than Saturday, so Sunday is the longer bar. Round to hundreds for the worksheet estimate, then use the exact numbers.', stories:[
    near('Weekend visitors','park',185,113,100,'visitors','Saturday','Sunday'),
  ]},
  420: {title:'Watch what “fewer” and “more” do', narration:'The bikes are fewer than the cars, so subtract before adding. The second week has more pages, so add to find that week. Rounding changes the numbers, not the story.', stories:[
    near('3 · Cars and bikes','bike',185,-113,10,'vehicles','Cars','Bikes'),
    near('4 · Kacy’s reading','books',215,62,10,'pages','Week 1','Week 2'),
  ]},
  421: {title:'Find the amount you still need', narration:'For the strawberries, remove the ones already packed before making new bags. For the reading prize, find the points earned before finding what is missing.', stories:[
    s('Example · Strawberries','berry',[
      f('Take out the packed strawberries', 'Do not count strawberries that are already in bags.',[row('140 strawberries',used(105,'105 packed'),q(35,'35 to pack'))],'140 − 105 = 35'),
      f('Fill new bags of five', 'Count the equal groups. Every new bag must have five berries.',[row('Bags of five',add(35,'5 per bag',7))],'35 ÷ 5 = ?'),
    ]),
    gap('1 · Points for a reading prize','books',300,7,8,'points','days'),
  ]},
  422: {title:'Use a check to catch a slip', narration:'For stamps, compare the result to an estimate. For books, the three check-out counts are added, not subtracted. Even a reasonable estimate cannot catch every small slip.', stories:[
    s('2 · Stamp collection','ticket',[
      f('Join before removing', 'Add both countries’ stamps before taking out the ones in the scrapbook.',[row('Stamps',q(243,'243'),add(58,'58')),row('After scrapbook',used(129,'129 in album'),q(172,'172 loose'))],'243 + 58 − 129 = 172'),
      f('Check by rounding to tens', 'The estimate of 170 is close to 172, so 172 is reasonable.',[row('Approximate check',used(130,'130 in album'),add(170,'170 loose'))],'240 + 60 − 130 ≈ 170'),
    ]),
    s('3 · Library checkouts','books',[
      f('Keep all three times of day', 'Morning, afternoon and evening all belong in the total.',[row('One day',q(134,'134 morning'),add(254,'254 afternoon'),q(118,'118 evening'))],'134 + 254 + 118 = ?'),
      f('Check a small slip exactly', 'The estimate is about 500. Both 496 and 506 look close, so check the exact addition and whether you carried a ten.',[row('Estimate with tens',q(130,'130'),add(250,'250'),q(120,'120'))],'130 + 250 + 120 ≈ 500'),
      f('Find the missing ten', '388 plus 118 makes 16 ones. If you write the 6 but forget to carry its ten, you can get 496. Carrying that ten makes 506.',[row('Forgot a ten',used(496)),row('Exact total',q(506))],'496 + 10 = 506'),
    ]),
  ]},
  423: {title:'Check the relationship before choosing an equation', narration:'Jason has fewer votes than Rosa, not more. In the grocery problem, the single jicamas and the bunched jicamas make the whole. Look for any equation that keeps those relationships true.', stories:[
    s('4–5 · Election votes','ballot',[
      f('Find Jason’s votes', 'Rosa’s 314 is the greater amount. Take away the difference to find Jason’s votes.',[row('Rosa',q(314)),row('Jason',q(296,'Jason’s votes'),used(18,'18 fewer'))],'314 + (314 − 18) = ?'),
      f('Round correctly', 'To the nearest hundred, 314 is closer to 300, and 18 is closer to zero. An estimate of 800 treats 314 as 400.',[row('Correct estimate',q(300,'300'),add(300,'300')),row('Wrong estimate',used(400,'400'),used(400,'400'))],'300 + (300 − 0) ≈ 600'),
    ]),
    s('6 · Jicama bunches','plants',[
      f('Count the bunched part', 'There are four bunches with nine jicamas each. Call that part b.',[row('Four bunches',add(36,'9 per bunch',4))],'4 × 9 = b'),
      f('Relate part and whole', 'You can subtract b from 108 or add b to the singles. The bars show why both work.',[row('108 jicamas',add(36,'b in bunches'),ask(72,'j singles'))],'108 − b = j  ·  j + b = 108'),
    ],'b'),
  ]},
  424: {title:'Finish with an estimate and an explanation', narration:'Put the packed books with the books left to pack. For the bills, check which estimate is high enough. For the jars, explain why the two boxes must be added before you divide.', stories:[
    total('7 · Book order','books',q(210,'210 still to pack'),3,5,'packed books','boxes'),
    s('8 · Pay the bills','money',[
      f('Line up the three exact bills', 'The exact total is the amount the estimate needs to cover.',[row('Exact bills',q(125,'$125'),q(115,'$115'),q(138,'$138'))],'125 + 115 + 138 = 378'),
      f('Which estimate is high enough?', 'At the nearest ten the estimate is above the exact amount; at the nearest hundred it is below.',[row('Tens: $390',add(130,'$130'),add(120,'$120'),add(140,'$140')),row('Exactly',q(378,'$378')),row('Hundreds: $300',used(100,'$100'),used(100,'$100'),used(100,'$100'))]),
    ]),
    join('9 · Pickle jar journal','jars',q(30,'30 jars'),add(18,'18 jars'),6,8,'Rows of 6','jars'),
  ]},
};
