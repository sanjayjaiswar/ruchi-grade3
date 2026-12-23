import { LessonSolutions, section, ordered, context, challenge, copyWords, writing, corrections } from './spelling-solutions.types';

// Spectrum Spelling Grade 3, printed pp. 50–95; key pp. 164–175.
// Sample breaks and counts match the ruled writing areas in the original workbook.
export const SOLUTIONS_11_20: Record<number, LessonSolutions> = {
  11: [
    [context('Money Isn’t Everything', 'tower / allow / amount / mouth / frown / shower / shout / flower / cloud / about'), challenge('hours, counting, down, loud, sound, outside, ground, around, power, now'),
      section('Word Building', 'Add ground or out to form a compound word.', ['1. back | back + ground = background', '2. cook | cook + out = cookout', '3. look | look + out = lookout', '4. play | play + ground = playground'])],
    [ordered('Fun with Words', 'Complete the rhyming sentences.', 'amount / frown / cloud / allow / shower / shout / about / tower', 'Match count–amount, crown–frown, loud–cloud, cow–allow, flower–shower, out–shout, scout–about, and power–tower.'),
      copyWords('ounce / thousand / round / pound'), section('Words Across the Curriculum — sentences', 'Complete both blanks in each numbered sentence.', ['1. Weight units | ounce, pound', '2. Rounding | round, thousand'], 'These complete the workbook wording. Item 1 calls the ounce the smallest unit; that is an oversimplification, since smaller customary units also exist.')],
    [writing(
      "Write a poem about nature. Use at least four words from the box.",
      ["After the Shower",
       "A cloud drifts past the old stone tower,",
       "And rain beads on a yellow flower.",
       "A robin shakes its dripping wings,",
       "And in the puddle, little rings",
       "Grow wide and thin until they fade.",
       "The sun comes out. The robin stays."].join('\n'),
      "The poem moves from sky to flower to puddle in one scene. The sentence about the puddle runs across two lines so the rings have time to spread.", 7
    ), corrections(['abowt | about', 'Clowds | Clouds', 'shouers | showers', 'thosands | thousands'])]
  ],
  12: [
    [section('Words in Context — A Winter Morning', 'Fill the ten blanks in reading order.', [
      '1. got up at ___ | dawn | Dawn is when morning light first appears.',
      '2. coats and boots ___ it was cold | because | Because introduces the reason for wearing warm clothes.',
      '3. walked ___ | across | Across tells how they moved from one side to the other.',
      '4. our front ___ | lawn | A lawn is an area of grass.',
      '5. flower ___ | stalk | The stalk supports the flower.',
      '6. covered with ___ | frost | Frost is the icy covering on the plants.',
      '7. start to ___ out | thaw | To thaw is to become unfrozen as things warm up.',
      '8. didn’t ___ to each other | talk | They stayed quiet.',
      '9. ___ prints | paw | An animal’s paws leave these prints.',
      '10. ___ sight of some deer | caught | Caught sight means noticed or saw.'
    ]), challenge('walk, walked, saw, smaller, fawn, paused'),
      section('Word Building', 'Write -ed in the first blank, then write the complete past-tense verb.', ['1. frost + ed | frosted', '2. talk + ed | talked', '3. thaw + ed | thawed', '4. crawl + ed | crawled', '5. walk + ed | walked', '6. haunt + ed | haunted'], 'Keep the base word and add -ed to tell about something that already happened.')],
    [section('Fun with Words — riddles', 'Use the clues to choose a spelling word.', ['1. Cold and white; arrives overnight | frost | Frost can form on a cold surface overnight.', '2. Green and neat under bare feet | lawn | A lawn is grass around a home or building.', '3. Begins the day with glowing rays | dawn | Dawn is the start of daylight.', '4. Attached to a flower; straight and strong | stalk | The stalk holds the flower up.', '5. Like a hand or foot; makes a print | paw | A paw is an animal’s foot.', '6. An action that warms something frozen | thaw | To thaw is to become unfrozen.']),
      copyWords('draw / straw / chalk / gloss'),
      section('Words Across the Curriculum — analogies', 'Complete each relationship.', ['1. Pot : clay :: basket : ___ | straw | Both pairs name an object and a material used to make it.', '2. Paint : brush :: ___ : pencil | draw | You paint with a brush and draw with a pencil.', '3. Dull : matte :: shiny : ___ | gloss | Gloss names a shiny finish.', '4. Drops : paint :: dust : ___ | chalk | Paint can leave drops; chalk can leave dust.'])],
    [writing(
      "Write a description of a winter day. Use at least four words from the box.",
      ["At dawn, frost made our lawn white.",
       "A line of paw prints led across the snow",
       "to a gap under the fence. By lunch,",
       "the snow began to thaw. I went back,",
       "but only wet grass marked the trail."].join('\n'),
      "Following the same trail from morning to lunch gives this winter description a beginning, a change, and an ending.", 5
    ),
      section('Dictionary Practice', 'Decide how the bold word is used in each sentence.', ['1. The lion stalked its prey. | verb | Stalked tells what the lion did: it tracked its prey.', '2. I saw the sun rise in the morning. | verb | Saw is the past tense of see and tells what I did.', '3. The teeth of the saw cut into the wood. | noun | Here saw names a cutting tool.', '4. The tulip’s stalk is tall and straight. | noun | Here stalk names a part of a plant.'], 'Use the meaning in the sentence. The same spelling can name a thing in one sentence and show an action in another.')]
  ],
  13: [
    [context('My Tree House', 'right / not / so / wood / piece / write / knot / would / peace'), challenge('I, to, do, made, board, in, some, for'),
      section('Word Building', 'Replace each incorrect homophone.', ['1. bee | be', '2. one | won', '3. where | wear', '4. weight | wait'], 'The sound stays the same, but the spelling must fit the sentence’s meaning.')],
    [section('Fun with Words', 'Fill both blanks with homophones.', ['1. ___ you like to buy some ___? | Would, wood', '2. I can ___ untie this ___. | not, knot', '3. ___ the ___ spelling words | write, right', '4. at ___ in this little ___ | peace, piece', '5. Sue will ___ so… | sew, so']),
      copyWords('cent / sent / whole / hole / greater / grater / pair / pear'), ordered('Words Across the Curriculum — sentences', 'Choose the math homophone.', 'greater / cent / whole / pair')],
    [writing(
      "Write a list of things you would do to set up a campsite. Use at least four words from the box.",
      ["1. Find the right place for the tent.",
       "2. Clear away rocks and bits of wood.",
       "3. Lay the groundsheet flat.",
       "4. Slide each pole into its sleeve.",
       "5. Raise the tent and stake its corners.",
       "6. Tie a knot in each rope to hold it.",
       "7. Write down our campsite number."].join('\n'),
      "The steps follow the order you need at camp. The number is useful later, once you leave the site to explore.", 7
    ), corrections(['rite | right', 'woud | wood', 'soo | so', 'Wright | Write', 'paece | peace'])]
  ],
  14: [
    [context('Picnic Invitation', 'you’re / I’d / They’ll / she’ll / he’d / I’ve / wouldn’t / We’ve / weren’t / you’ll'), challenge('I’m, We’re, He’s, doesn’t, it’s, we’d')],
    [section('Fun with Words', 'Circle the two words, reverse their order, and contract them.', ['1. Have we | we have → we’ve', '2. Will she | she will → she’ll', '3. Will you | you will → you’ll', '4. Are you | you are → you’re', '5. Have I | I have → I’ve', '6. Will they | they will → they’ll', '7. Would he | he would → he’d', '8. Would I | I would → I’d'], 'The apostrophe marks the letters left out. Keep I capitalized.'),
      copyWords('it’ll / shouldn’t / you’d / they’d'), ordered('Words Across the Curriculum — sentences', 'Choose the contraction.', 'you’d / they’d / it’ll / shouldn’t')],
    [writing(
      "Write an invitation asking a friend to come to a picnic or party. Use at least four words from the box.",
      ["Dear Maya,",
       "You’re invited to a picnic this Saturday",
       "at noon by the big tree in Maple Park.",
       "I’ve packed a kite, and we’ve got room",
       "to run. I’d love for you to bring yours,",
       "too. You’ll see mine above the trees",
       "if you get there before I see you!",
       "Your friend, Jo"].join('\n'),
      "The kite gives the guest something to look forward to and a way to find the group. Each apostrophe belongs to a contraction from the box.", 8
    ),
      section('Dictionary Practice', 'Write the vowel symbols shown by the supplied key.', ['1. I’ve | /ī/', '2. they’ll | /ā/', '3. he’d | /ē/', '4. I’ve | /ī/', '5. wouldn’t | /ü/', '6. we’ve | /ē/', '7. they’d | /ā/', '8. shouldn’t | /ü/'], 'Source note: the printed exercise repeats I’ve in items 1 and 4. The key uses /ü/ for items 5 and 8; those marks are reproduced as source notation, not IPA. In ordinary pronunciation, the stressed vowel in would/should is the vowel in good; the key’s notation is inconsistent with its /ü/ lesson. Publisher correction unverified.')]
  ],
  15: [
    [context('I Like Art', 'learn / school / favorite / never / work / always / picture / other / done / again'),
      section('Word Building', 'Add un- and write the new word.', ['1. un + done | undone', '2. un + lock | unlock', '3. un + button | unbutton', '4. un + even | uneven', '5. un + fold | unfold', '6. un + made | unmade', '7. un + load | unload', '8. un + sure | unsure'], 'The prefix can mean not or reverse an action.')],
    [section('Fun with Words', 'Make at least four smaller words from each printed word. Write the four words together on that word’s one line. These are possible answers.', ['1. other | or, the, hot, toe', '2. done | on, one, do, end', '3. picture | it, rip, ripe, tip', '4. favorite | fit, toe, for, fat', '5. always | way, as, was, saw', '6. learn | ear, near, real, lean'], 'Start with other: take o + r to form or. Rearrange t + h + e as the, then use h + o + t for hot and t + o + e for toe. Write or, the, hot, toe on the one line. Reset the letters for each word and never use a letter twice unless the printed word repeats it.'),
      copyWords('square / triangle / circle / sphere'), ordered('Words Across the Curriculum — sentences', 'Complete each shape description.', 'triangle / sphere / square / circle')],
    [writing(
      "Write a description of a work of art that you like. Use at least four words from the box.",
      ["In my favorite picture, a red triangle",
       "forms the roof of a small white house.",
       "A yellow circle hangs just above it.",
       "Three birds sit on a fence below.",
       "Two look toward the sun, but the third",
       "tilts its head as if it can see me.",
       "I look for that little bird every time."].join('\n'),
      "The writer moves the reader’s eye from the roof to the sun to the fence, then says which detail makes the painting a favorite.", 7
    ), corrections(['favorete | favorite', 'picsure | picture', 'sircles | circles', 'agan | again', 'neaver | never'])]
  ],
  16: [
    [context('Alaska', 'spring / sprout / strip / strange / stream / split / spread / strong / splash / spray'), challenge('sprinkled, Straight, splendid'),
      section('Word Building', 'Write -ing and then the complete word.', ['1. sprout + ing | sprouting', '2. spread + ing | spreading', '3. spray + ing | spraying', '4. splash + ing | splashing'])],
    [section('Fun with Words', 'Make at least five smaller words, at least three letters each, from each printed word. Write all five words on that word’s one line. These are possible answers.', ['1. spring | ring, sip, pin, spin, sing', '2. stream | meat, mate, team, seam, seat', '3. spread | read, red, dare, dear, spear', '4. split | lit, spit, sit, sip, pit', '5. spray | pay, ray, pray, say, rap', '6. strange | range, sang, tan, gear, stag', '7. strip | rip, trip, pit, sit, stir', '8. sprout | out, pot, spot, stop, tour'], 'Start with s + i + p to make sip. Reorder those letters and add n to make spin. Reset the spring letters before each new word: pin, sing and ring add three more. Write sip, spin, pin, sing, ring on the one line. Check that each word has at least three letters and uses only the printed letters.'),
      copyWords('stripe / sprinkle / strum / straight'), ordered('Words Across the Curriculum — sentences', 'Complete the art sentences.', 'strum / stripe / straight / sprinkle')],
    [writing(
      "Write a description of a place you have visited. Use at least four words from the box.",
      ["Last spring, I walked to a stream",
       "where frogs splash beside the rocks",
       "and tiny green shoots sprout nearby."].join('\n'),
      "One walk leads to one little scene. With only three lines, the frogs and the shoots are the details worth keeping.", 3
    ),
      section('Dictionary Practice', 'Give the part of speech and the numbered meaning from the printed entries.', ['1. spread seeds | verb, definition 2 | The farmer covers the soil with a layer of seeds.', '2. a broken spring | noun, definition 2 | Spring names a coiled piece of metal.', '3. cheese spread | noun, definition 2 | Spread names a soft food.', '4. spring out | verb, definition 1 | Spring means jump or move quickly.'])]
  ],
  17: [
    [context('My Favorite Restaurant', 'place / center / since / rice / sauce / spice / silence / juice / pencil / erase'), challenge('Restaurant, small, restaurant, city, sister, first, simple, sweet, server, writes'),
      section('Word Building', 'Drop the final e, then add y.', ['1. spice | spicy', '2. noise | noisy', '3. ice | icy', '4. shine | shiny', '5. taste | tasty', '6. smoke | smoky'])],
    [section('Fun with Words', 'Write s or c in each blank.', ['1. _pi_e | s, c → spice', '2. pen_il | c → pencil', '3. _au_e | s, c → sauce', '4. ri_e | c → rice', '5. pla_e | c → place', '6. era_e | s → erase', '7. _enter | c → center', '8. _ilen_e | s, c → silence', '9. jui_e | c → juice', '10. _in_e | s, c → since']),
      copyWords('cell / sense / cycle / science'), ordered('Words Across the Curriculum — sentences', 'Choose the science word.', 'Science / cell / sense / cycle')],
    [writing(
      "Write a description of a meal that you like. Use at least four words from the box.",
      ["My favorite meal is chicken and rice",
       "with Grandma’s tomato sauce. She stirs",
       "in a pinch of spice, then spoons the",
       "sauce over the rice so it soaks in.",
       "After a warm bite, I sip cold apple",
       "juice. Then I scoop up the last few",
       "grains of rice where the sauce pools."].join('\n'),
      "The details follow one plate from serving to the last bite. The cold juice makes sense because it follows a warm, spicy bite.", 7
    ), corrections(['spise | spice', 'senter | center', 'risce | rice', 'sause | sauce', 'juise | juice'])]
  ],
  18: [
    [context('Talent Show', 'large / gym / stage / giant / page / jacket / joke / magic / range / judge'), challenge('just, Gina, Jim, enjoy'),
      section('Word Building', 'Drop the final e and add -er.', ['1. joke | joker', '2. erase | eraser', '3. hike | hiker', '4. race | racer', '5. write | writer', '6. move | mover'], 'These new nouns name someone or something that performs the action.')],
    [section('Fun with Words', 'Complete the crossword.', ['Across 1: decide | judge', 'Across 3: a trick or riddle | joke', 'Across 5: area for a play | stage', 'Down 1: a light coat | jacket', 'Down 2: place to exercise | gym', 'Down 4: huge | giant']),
      copyWords('general / journey / wage / religion'), ordered('Words Across the Curriculum — groups', 'Choose the related social studies word.', 'wage / religion / journey / general')],
    [writing(
      "What kind of act would you like to perform in a talent show? Describe that act. Use at least four words from the box.",
      ["For the talent show, I’d walk onto the",
       "gym stage in a bright jacket. I’d show",
       "everyone an empty box and joke that",
       "it holds a garden. Then I’d lift the lid",
       "and pull out a giant paper flower.",
       "I’d hand it to the judge before my bow."].join('\n'),
      "The joke sets up the surprise. Show the empty box first so the audience knows why the flower is unexpected.", 6
    ),
      ordered('Dictionary Practice', 'Write all fourteen words in alphabetical order.', 'general / giant / gym / jacket / joke / journey / judge / large / magic / page / range / religion / stage / wage', 'Compare the next letter when two words begin alike: joke comes before journey because k comes before u.')]
  ],
  19: [
    [context('My Aunt Alice', 'city / lady / parties / puppies / ladies / party / cities / puppy / pennies / penny'),
      section('Word Building', 'Name each baby animal.', ['1. dog | puppy', '2. goat | kid', '3. deer | fawn', '4. cow | calf', '5. duck | duckling', '6. cat | kitten', '7. bird | chick', '8. pig | piglet'])],
    [ordered('Fun with Words', 'Complete posters 1–6.', 'penny / city / puppies / ladies / cities / puppy', 'Use the singular for one and the plural for more than one.'),
      copyWords('pony / ponies / berry / berries'), section('Words Across the Curriculum — sentences', 'Fill both blanks in each numbered item.', ['1. Farm animals | ponies, pony', '2. Fruit | berry, berries'], 'For these words, change final y to ies to name more than one.')],
    [writing(
      "Write a list of things that you would like to do on a farm. Use at least four words from the box.",
      ["1. Brush a pony before breakfast.",
       "2. Lead the ponies out to the field.",
       "3. Give them fresh water.",
       "4. Take the puppies out to play.",
       "5. Taste one ripe berry by the barn.",
       "6. Pick more berries for a picnic.",
       "7. Share the basket with the farm crew."].join('\n'),
      "The list moves from caring for animals to picking fruit. Notice how pony and berry change when there’s more than one.", 7
    ), corrections(['puppes | puppies', 'poney | pony', 'berryes | berries', 'partie | party'])]
  ],
  20: [
    [context('A Busy Week', 'Monday / morning / Tuesday / Wednesday / Thursday / Friday / evening / Saturday / afternoon / Sunday'), challenge('Week, weekend, week, day, evening, overnight')],
    [ordered('Fun with Words', 'Use the bold sound or letter clue to choose the time word.', 'Friday / Monday / Sunday / Tuesday / morning / Saturday / evening', 'The clues point to fried–Friday, money–Monday, sun–Sunday, two–Tuesday, more–morning, sat–Saturday, and even–evening.'),
      copyWords('early / history / later / future'), ordered('Words Across the Curriculum — meanings', 'Match the four meanings.', 'later / history / future / early')],
    [writing(
      "Write a schedule that tells what you will do next week. Use at least four words from the box.",
      ["Monday afternoon: Borrow a book.",
       "Tuesday evening: Read chapter one.",
       "Wednesday morning: Make a bookmark.",
       "Friday afternoon: Finish the book.",
       "Saturday morning: Return the book."].join('\n'),
      "The same book connects all five entries, but it still reads like a schedule: each line tells when and what.", 5
    ),
      corrections(['Sonday | Sunday', 'afternone | afternoon', 'Tousday | Tuesday', 'Wensday | Wednesday', 'Thurday | Thursday'])]
  ],
};
