// Printed “Words in Writing” boxes, by printed workbook page, not lesson index.
const BOX: Readonly<Record<number, string>> = {
  9:'bath|than|bottle|trash|pocket|odd|fact|hobby|damp|lots|flock|flap|gallon|pattern',
  13:'else|finish|summer|ready|fence|edge|nickel|buzz|head|lift|visit|live|hundred|minute',
  17:'goal|away|alone|chose|coach|vote|scale|fail|most|awake|crayon|raise|locate|police',
  21:'high|wheel|smile|lucky|might|mile|area|easy|busy|street|wipe|between|twice|equal',
  25:'cool|lose|true|mood|clue|dew|root|rule|noon|move|grew|scoop|pollute|dune',
  31:'well|puff|smell|spill|unless|mass|cliff|miss|fill|guess|stuff|grill|chill|fall',
  35:'settle|rattle|cattle|ripple|single|battle|jungle|eagle|saddle|middle|turtle|pebble|castle|maple',
  39:'letter|happen|rabbit|soccer|zipper|mammal|pulley|dollar|better|hammer|dinner|ladder|litter|matter',
  43:'making|hiked|hoped|hiding|diving|creating|shaping|shining|having|skated|baked|riding|glazed|fired',
  49:'point|voice|join|annoy|spoil|soil|boiling|noise|enjoy|loyal|choice|avoid|oyster|poison',
  53:'about|tower|flower|allow|amount|ounce|round|frown|cloud|mouth|shout|shower|thousand|pound',
  57:'because|lawn|dawn|thaw|across|draw|chalk|talk|frost|paw|caught|stalk|straw|gloss',
  63:'so|not|wood|write|piece|cent|greater|pair|whole|sew|knot|would|right|peace|sent|grater|pear|hole',
  67:'I’d|she’ll|I’ve|weren’t|you’ll|shouldn’t|you’d|he’d|you’re|they’ll|we’ve|wouldn’t|it’ll|they’d',
  71:'done|always|school|favorite|work|square|circle|other|never|learn|again|picture|triangle|sphere',
  77:'splash|strong|stream|split|spread|stripe|strum|strip|spray|spring|sprout|strange|sprinkle|straight',
  81:'rice|sauce|spice|juice|pencil|cell|cycle|silence|place|center|erase|since|sense|science',
  85:'joke|large|stage|range|jacket|general|wage|gym|page|giant|magic|judge|journey|religion',
  89:'penny|lady|puppy|city|party|pony|berry|pennies|ladies|puppies|cities|parties|ponies|berries',
  95:'Friday|morning|Saturday|Monday|Thursday|later|future|Sunday|Tuesday|evening|afternoon|Wednesday|early|history',
  99:'March|May|January|June|August|October|season|winter|July|September|April|November|February|December|calendar|autumn',
  103:'Mother’s Day|Independence Day|Labor Day|New Year’s Day|Martin Luther King Day|Thanksgiving|Father’s Day|Valentine’s Day|Christmas|Ramadan|Columbus Day|Halloween|Memorial Day|Hanukkah',
  109:'gift|left|held|wild|drift|gold|craft|sold|raft|swift|after|world|mold|tuft',
  113:'quiet|queen|quilt|quick|quite|quart|quotient|quack|squeeze|squeak|squirrel|question|quarter|quiz',
  117:'know|knife|wrong|wrote|wren|written|known|wrist|knob|knee|knock|knight|writing|knew',
  121:'half|match|myself|pitcher|crumb|lamb|calf|thumb|climb|scratch|shelf|kitchen|hatch|switch',
  127:'care|share|hair|chair|dare|air|mare|wear|bear|pear|fair|stare|hare|lair',
  131:'dirt|door|hurt|before|sport|fur|herd|order|worst|score|hurry|nurse|storm|forest',
  135:'popcorn|sailboat|barefoot|moonlight|sandcastle|eardrum|rainbow|cookout|seashell|birthday|airplane|everything|snowflake|backbone',
  139:'hallway|farmhouse|inside|driveway|downstairs|railroad|stoplight|sidewalk|hillside|springtime|cornfield|horseback|firefighter|crosswalk',
};
const normalize = (token: string) => token.toLowerCase().replace(/’/g,"'").replace(/‑/g,'-').replace(/\s+/g,' ');
export function writingWordPattern(words: readonly string[], flags = 'iu'): RegExp {
  const values = [...words].sort((a,b)=>b.length-a.length).map(word =>
    word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[’']/g,"[’']").replace(/ /g,'\\s+'));
  return new RegExp(values.length ? "(?<![\\p{L}’'-])(" + values.join('|') + ")(?![\\p{L}’'-])" : '(?!)',flags);
}
export function writingWordsUsed(page: number, answer: string): string[] {
  const words = BOX[page]?.split('|') ?? [];
  const hits = new Set([...answer.matchAll(writingWordPattern(words,'giu'))].map(match => normalize(match[0])));
  return words.filter(word => hits.has(normalize(word)));
}
