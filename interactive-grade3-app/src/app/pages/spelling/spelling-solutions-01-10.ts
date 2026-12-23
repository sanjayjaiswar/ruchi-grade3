import { LessonSolutions, section, ordered, context, challenge, copyWords, writing, corrections } from './spelling-solutions.types';

// Verified against Spectrum Spelling Grade 3, printed pp. 6–49; key pp. 153–163.
// Explanations and writing samples are original supplemental material.
export const SOLUTIONS_01_10: Record<number, LessonSolutions> = {
  1: [
    [context('Science Is Everywhere', 'than / hobby / pocket / trash / bottle / lots / damp / flock / flap / bath'),
      challenge('at, and, that, watched, as, glass, After, patches, animals'),
      section('Word Building', 'Name each group of animals.', ['1. cows | herd', '2. whales | pod', '3. ants | colony', '4. geese | gaggle', '5. fish | school', '6. bees | swarm', '7. wolves | pack', '8. clams | bed'], 'Each answer is a group name, such as a flock of birds.')],
    [ordered('Fun with Words', 'Complete the sentences with rhyming spelling words.', 'damp / flock / pocket / trash / bath / lots / flap', 'The pairs are camp–damp, rock–flock, rocket–pocket, cash–trash, math–bath, cots–lots, and nap–flap.'),
      copyWords('odd / gallon / fact / pattern'), ordered('Words Across the Curriculum — sentences', 'Complete the four sentences.', 'gallon / fact / odd / pattern', 'For item 3, an odd whole number cannot be divided into two equal whole-number groups without a remainder.')],
    [writing(
      "Write notes about something you found outside. Use at least four words from the box.",
      ["Rainy walk: a leaf beside the path",
       "Still damp when I picked it up.",
       "An odd pattern of spots on the back,",
       "like tiny dots in a row along the stem.",
       "One spot rubbed off; it was only dirt.",
       "I slipped the leaf into my pocket",
       "to see if the dots faded as it dried."].join('\n'),
      "These notes follow one find from the path to a closer look. The spot that rubs off gives the last note a reason to be there.", 7
    ),
      corrections(['domp | damp', 'then | than', 'poket | pocket', 'patten | pattern'])]
  ],
  2: [
    [context('Track Meet', 'summer / visit / live / fence / else / buzz / ready / lift / head / finish'),
      challenge('is, it’s, the, Students, from, other, run, with, us, in, city, come, next, runners, get, officials, into, becomes, breath, until')],
    [ordered('Fun with Words', 'Unscramble each group of letters.', 'live / head / finish / lift / else / ready / summer / fence', 'Use every letter once. Read the completed word to check it against the spelling list.'),
      copyWords('edge / hundred / nickel / minute'), ordered('Words Across the Curriculum — patterns', 'Complete each pattern.', 'hundred / edge / minute / nickel', 'The patterns group place-value names, shape terms, time units, and coins.')],
    [writing(
      "Write a newspaper article that tells about a sports event. Use at least four words from the box.",
      ["Ana Wins the Summer Race",
       "Ana won the 50-meter race at Oak Park",
       "on Saturday by half a step.",
       "She and Luis were side by side",
       "when a buzz rose along the fence.",
       "With ten meters left, Luis led.",
       "Ana caught him in the last two steps",
       "and reached the finish line first.",
       "Both runners shook hands after the race."].join('\n'),
      "Lead with who won, where, when, and how close it was. Then show the two runners trading the lead and meeting at the finish.", 9
    ),
      section('Dictionary Practice', 'Circle the second letter, then number each original list in alphabetical order.', [
        '1. finish, flap, fence, fall | Circle i, l, e, a. Write 3, 4, 2, 1. | Order: fall, fence, finish, flap.',
        '2. else, eel, edge, end | Circle l, e, d, n. Write 3, 2, 1, 4. | Order: edge, eel, else, end.',
        '3. hundred, hike, hold, head | Circle u, i, o, e. Write 4, 2, 3, 1. | Order: head, hike, hold, hundred.'
      ], 'The first letters match, so compare the second letters.')]
  ],
  3: [
    [context('A New Start', 'goal / chose / fail / alone / coach / raise / most / away / awake / crayon'),
      challenge('make, older, great, grades, won’t, play, video, games, makes, stay, homework, mistakes'),
      section('Word Building', 'Write the irregular past tense.', ['1. speak | spoke', '2. freeze | froze', '3. make | made', '4. lay | laid', '5. choose | chose', '6. hang | hung', '7. take | took', '8. come | came'], 'These verbs change their spelling instead of simply adding -ed.')],
    [ordered('Fun with Words', 'Complete signs 1–6.', 'alone / goal / away / coach / raise / most'), copyWords('vote / locate / scale / police'),
      ordered('Words Across the Curriculum — sentences', 'Fill in the four blanks.', 'scale / police / locate / vote', 'Match the word to its sentence: map scale, police officers, locate places, and vote.')],
    [writing(
      "Write a paragraph about a goal you would like to set and how you could meet it. Use at least four words from the box.",
      ["My goal is to juggle three balls, so I",
       "chose to start with two. On most days",
       "I’ll practice ten throws after school.",
       "Once I can catch both balls, my coach",
       "can show me how to add the third."].join('\n'),
      "The writer starts with two balls and decides when to add the third. That makes the plan something they can actually try and check.", 5
    ),
      corrections(['trale | trail', 'locait | locate', 'moste | most', 'awaike | awake', 'awaye | away'])]
  ],
  4: [
    [context('Our Class Car Wash', 'might / lucky / high / between / street / busy / easy / wipe / wheel / smile'),
      challenge('week, my, We, we, By, sky, sign, any, people, very, clean, shiny, even, every, free, Every'),
      section('Word Building', 'Add y and write each adjective.', ['1. rain + y | rainy', '2. moss + y | mossy', '3. dust + y | dusty', '4. rock + y | rocky', '5. wind + y | windy', '6. bump + y | bumpy', '7. pick + y | picky', '8. crust + y | crusty'], 'The ending -y turns these words into describing words.')],
    [section('Fun with Words', 'Fill the missing vowels, then read the whole word.', ['1. sm_l_ | i, e → smile', '2. str__t | e, e → street', '3. __s_ | e, a, y → easy', '4. w_p_ | i, e → wipe', '5. m_ght | i → might', '6. luck_ | y → lucky', '7. h_gh | i → high', '8. bus_ | y → busy', '9. b_tw__n | e, e, e → between', '10. wh__l | e, e → wheel']),
      copyWords('mile / twice / area / equal'), ordered('Words Across the Curriculum — word problem', 'Fill the blanks in reading order.', 'mile / equal / twice / area', 'The rectangle is 1 mile by 2 miles, so the answer to the final question is 2 square miles: 1 × 2 = 2.')],
    [writing(
      "Write the words for a poster advertising one way to raise money for a class field trip. Use at least four words from the box.",
      ["Class Car Wash",
       "Help pay for our class field trip!",
       "Saturday, noon to 3, on Main Street.",
       "Our busy crew will wash your car",
       "and wipe each wheel for five dollars.",
       "Pull up by the school to get in line!"].join('\n'),
      "A person passing by can tell what it costs, where to go, and how the money will help.", 6
    ),
      ordered('Dictionary Practice', 'Circle the word between each pair of guide words.', 'edge / spoon / wheel / break / more / between', 'Compare letters from left to right. For example, edge comes after easy and before elf.')]
  ],
  5: [
    [context('Movie Review', 'noon / scoop / rule / cool / true / lose / grew / move / mood / clue'),
      challenge('Movie, Review, movie, Sue, new, food, choose, soon, overdue'),
      section('Word Building', 'Add un- and write the new word.', ['1. un + do | undo', '2. un + pack | unpack', '3. un + like | unlike', '4. un + lucky | unlucky', '5. un + safe | unsafe', '6. un + dress | undress'], 'For these words, un- expresses not or reverses an action.')],
    [section('Fun with Words', 'Solve the clues and select the requested letters.', ['1. became bigger | grew → g', '2. midday | noon → oo', '3. unable to find something | lose → se', '4. a law or order | rule → l', '5. a feeling | mood → oo', '6. to lift up and out | scoop → s', '7. real | true → e', 'Riddle answer | A goose on the loose.'], 'Join the selected letters in order: g + oo + se, then l + oo + s + e.'),
      copyWords('dew / dune / root / pollute'), ordered('Words Across the Curriculum — meanings', 'Match each definition.', 'dune / dew / root / pollute')],
    [writing(
      "Write a summary of a movie you like. Use at least four words from the box.",
      ["Finding Nemo",
       "A diver takes Nemo, and Marlin fears",
       "he’ll lose his son. A mask gives him",
       "a clue, so he and Dory move toward",
       "Sydney. Nemo escapes the tank, and",
       "the mood lifts when they find each other."].join('\n'),
      "The mask matters because it points Marlin toward Nemo. The summary keeps that clue and the reunion while leaving smaller adventures out.", 6
    ),
      corrections(['trew | true', 'mude | mood', 'clew | clue', 'grue | grew', 'loose | lose'])]
  ],
  6: [
    [context('Summer Cookout', 'miss / unless / puff / fill / guess / smell / grill / well / spill / stuff'),
      challenge('ill, small, hill, will, tell, Still, all, mess, off, kickball'),
      section('Word Building', 'Add -er and -est to compare.', ['1. few | fewer, fewest', '2. tall | taller, tallest', '3. light | lighter, lightest'], 'Use -er to compare two and -est to compare three or more.')],
    [section('Fun with Words', 'Complete the crossword.', ['Down 1: pack tightly | stuff', 'Down 2: cook on open flames | grill', 'Down 3: odor | smell', 'Across 2: uncertain answer | guess', 'Across 4: in a good way or state | well', 'Across 5: make full | fill'], 'Where words cross, the letter must work in both words.'),
      copyWords('mass / chill / cliff / fall'), ordered('Words Across the Curriculum — meanings', 'Match the four definitions.', 'chill / fall / cliff / mass')],
    [writing(
      "Describe something you like to do in the summer. Use at least four words from the box.",
      ["On summer nights I help Dad at the",
       "grill. I know the corn is nearly done",
       "when I smell it and hear it sizzle. Dad",
       "sets it on a plate, and I fill our cups",
       "with ice so our juice stays nice and chill."].join('\n'),
      "The sights, sounds, and smells are all part of the same moment: helping Dad get dinner ready outside.", 5
    ),
      section('Dictionary Practice', 'Use the dictionary entries on the page.', ['1. Noun and adjective | well', '2. Meaning of stuff as a verb | to cram or pack tightly', '3. Number of noun definitions for well | two', '4. Word with the short e sound | well'], 'The abbreviations n., v., and adj. identify noun, verb, and adjective meanings.')]
  ],
  7: [
    [context('The West', 'settle / saddle / middle / single / eagle / cattle / rattle / pebble / turtle / ripple'),
      challenge('handle, little, tumble, simple, special'),
      section('Word Building', 'Make compound words.', ['1. ___ + snake | rattle + snake = rattlesnake', '2. ___ + neck | turtle + neck = turtleneck', '3. ___ + weed | tumble + weed = tumbleweed', '4. ___ + light | candle + light = candlelight'], 'Join the two complete words without a space.')],
    [ordered('Fun with Words', 'Choose words containing cat, set, sad, rip, and rat.', 'cattle / settle / saddle / ripple / rattle', 'Look for the smaller word at the beginning of each answer.'),
      copyWords('battle / jungle / castle / maple'), ordered('Words Across the Curriculum — sentences', 'Fill the four blanks.', 'castle / jungle / maple / battle')],
    [writing(
      "Describe a place in nature that you like. Use at least four words from the box.",
      ["Under a maple by the pond, I sit where",
       "the roots make a seat. A turtle rests",
       "on a rock out in the sun. When I toss",
       "a pebble past it, a ripple spreads",
       "across the pond and rocks a single",
       "leaf. The leaf settles, but the turtle",
       "never moves from its warm spot."].join('\n'),
      "Watch the same spot from start to finish. The leaf moves after the pebble lands, but the turtle stays put.", 7
    ),
      corrections(['mapel | maple', 'pebbele | pebble', 'middel | middle', 'singel | single', 'turtel | turtle'])]
  ],
  8: [
    [context('Shopping Trip', 'letter / zipper / better / rabbit / dollar / soccer / ladder / hammer / happen / dinner'), challenge('buttons, funny, slippers, floppy'),
      section('Word Building', 'Double the final consonant, then add -er and -est.', ['1. wet | wetter, wettest', '2. sad | sadder, saddest', '3. hot | hotter, hottest'], 'Each word keeps its short vowel sound. Write both copies of the final consonant.')],
    [ordered('Fun with Words', 'Complete the eight analogies.', 'ladder / soccer / better / rabbit / zipper / hammer / letter / dinner', 'Match the relationship: rungs are parts of a ladder, soccer is played on a field, and a hammer drives a nail.'),
      copyWords('mammal / pulley / litter / matter'), ordered('Words Across the Curriculum — groups', 'Choose the related science word.', 'pulley / matter / mammal / litter')],
    [writing(
      "Write a letter to a friend. Use at least four words from the box.",
      ["Dear Maya,",
       "Thanks for your letter! I’ve gotten",
       "better at passing the soccer ball",
       "since you showed me how. Could we",
       "try those passes again after dinner?",
       "Your friend,",
       "Sam"].join('\n'),
      "The letter thanks Maya for something specific and gives her a reason to write back.", 7
    ),
      ordered('Dictionary Practice', 'Circle the correctly divided word.', 'din-ner / ac-ci-dent / pos-si-ble / soc-cer / to-mor-row / buf-fa-lo', 'Say each syllable as you read the parts.')]
  ],
  9: [
    [context('First day at camp', 'hoped / having / shining / making / riding / baked / hiked / diving / skated / hiding'), challenge('invited, chasing'),
      section('Word Building', 'Write the base word and its -ing form.', ['1. hiked | hike → hiking', '2. skated | skate → skating', '3. baked | bake → baking', '4. shined | shine → shining'], 'Restore the final e for the base word, then drop it before adding -ing.')],
    [ordered('Fun with Words', 'Complete the tongue-twisters.', 'making / hoped / shining / baked / skated / diving / hiding / having', 'Read the repeated beginning sounds aloud to check the tongue-twister.'),
      copyWords('creating / glazed / shaping / fired'), ordered('Words Across the Curriculum — paragraph', 'Fill the art words in reading order.', 'creating / shaping / fired / glazed')],
    [writing(
      "Write an invitation to a party you would like to have. Use at least four words from the box.",
      ["Come make clay animals with me!",
       "I’m having a party at my house",
       "on Saturday at two. We’ll start by",
       "shaping clay paws and ears. While",
       "our animals dry, we’ll eat the",
       "cookies I baked. I’m making a turtle.",
       "What will you make? Reply by Friday!"].join('\n'),
      "The invitation gives a place and time, shows what guests will do, and makes it easy to reply.", 7
    ),
      corrections(['haveing | having', 'shineing | shining', 'diveing | diving', 'makeing | making', 'bakede | baked'])]
  ],
  10: [
    [context('Soccer Is a Team Sport', 'join / enjoy / loyal / avoid / spoil / choice / point / voice / noise / annoy'), challenge('boys’, joy, destroy'),
      ordered('Word Building', 'Add -ing to the eight words.', 'enjoying / pointing / joining / avoiding / spoiling / annoying / broiling / destroying', 'Keep the base word and add -ing. Do not remove the y in enjoy, annoy, or destroy.')],
    [section('Fun with Words', 'Fill the missing vowels and read the complete word.', ['1. l___l | o, y, a → loyal', '2. v__c_ | o, i, e → voice', '3. n__s_ | o, i, e → noise', '4. _nn__ | a, o, y → annoy', '5. _v__d | a, o, i → avoid', '6. p__nt | o, i → point', '7. ch__c_ | o, i, e → choice', '8. _nj__ | e, o, y → enjoy']),
      copyWords('soil / oyster / boiling / poison'), ordered('Words Across the Curriculum — meanings', 'Match the four meanings.', 'oyster / boiling / soil / poison')],
    [writing(
      "Write a newspaper article about a sports event you saw. Use at least four words from the box.",
      ["Falcons Win by One Point",
       "I watched the Falcons beat the Owls",
       "21–20 at the gym on Friday. Mia’s",
       "voice cut through the noise of loyal",
       "fans as she called for the ball and scored."].join('\n'),
      "The headline gives the result. The story adds one play the writer saw that explains how the game ended.", 5
    ),
      section('Dictionary Practice', 'Sort the words from the box by syllable count, then alphabetize each group.', ['One syllable | choice, join, noise, point, soil, spoil, voice', 'Two syllables | annoy, avoid, boiling, enjoy, loyal, oyster, poison'], 'Source discrepancy: key p. 163 prints “boil” instead of the box’s “boiling” and puts “voice” in the two-syllable column. The groups above are an original supplemental correction: voice has one beat; boil-ing has two. The publisher’s intended correction is unverified.')]
  ],
};
