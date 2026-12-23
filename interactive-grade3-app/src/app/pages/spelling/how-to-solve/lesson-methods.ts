export type MethodKind = 'sound' | 'clue' | 'change' | 'sort' | 'plan' | 'tiles';
export interface Method {
  kind: MethodKind;
  title: string;
  action: string;
  before: string;
  after: string;
  why: string;
  options?: string[];
}
const make = (kind: MethodKind, source: string): Method => {
  const [title, action, before, after, why, choices] = source.split('|');
  return { kind, title, action, before, after, why, options: choices?.split(' / ') };
};
const sound = (s: string) => make('sound', s);
const clue = (s: string) => make('clue', s);
const change = (s: string) => make('change', s);
const sort = (s: string) => make('sort', s);
const plan = (s: string) => make('plan', s);
const tiles = (s: string) => make('tiles', s);
// One page group per printed workbook page, in the original order.
// Examples are supplemental. They model a method rather than listing workbook solutions.
export const METHODS: Readonly<Record<number, readonly Method[][]>> = {
  1: [
    [sound('Find the short vowel|Say both words. Which letter makes the middle sound?|m[a]p · p[o]t|map = short a · pot = short o|Say the whole word, tap the vowel, then write all the letters.')],
    [clue('Test a word inside the sentence|Which word names the thing that goes in a coat?|My keys fit in my ___.|My keys fit in my [pocket].|A pocket holds things. Reread the whole sentence, then scan the story for other short a and o sounds.|pocket / bottle / trash'),
     clue('Name a whole group|What word names bees together, not just one?|one bee · many bees together|many bees = a [swarm]|You need a group name. Look at the animal first, then match it to its group word.|swarm / bee / wing')],
    [sound('Use the rhyme, then the meaning|Change the start of camp to describe a wet towel.|[c]amp · The towel felt ___.|[d]amp · camp and damp rhyme|The ending sounds stay the same. The sentence tells you which rhyme fits.'),
     clue('Use a measurement clue|Which word names a measure of liquid?|a ___ of milk|a [gallon] of milk|Say and copy the new word first. Then use the unit clue to place it.|gallon / odd / pattern')],
    [plan('Plan discovery notes|Pick something you found outdoors. What did you notice about it?|What I found · How it looked · Where it was|a leaf · [damp] edges · by the wall|Plan a few details, then use at least four words from your page in your own notes.'),
     change('Check the vowel in a misspelling|Say the intended word. Which vowel sound do you hear?|d[o]mp|d[a]mp|Damp has the same short a as camp. Replace just the part that needs fixing.')]
  ],
  2: [
    [sound('Compare three short sounds|Say the middle sound in each word.|p[e]n · p[i]n · p[u]n|pen = short e · pin = short i · pun = short u|Say head too. Its ea can make short e, so sound alone does not always tell you every letter.')],
    [clue('Use the action to fill a track-meet blank|What does a runner do to a foot to raise it?|She will ___ her foot over the hurdle.|She will [lift] her foot over the hurdle.|Lift is an action; it fits after will. On the sound hunt, say found words aloud before circling.|lift / fence / summer')],
    [change('Build a word from mixed letters|Use each tile once. Try a consonant at the start and a vowel in the middle.|t · l · i · f|[l] · [i] · [f] · [t]|Read lift back and check that no letter is lost or used twice.'),
     sort('Continue the right kind of pattern|Name what the list is counting before you add a word.|one · ten · ___|one · ten · [hundred]|These are place-value names, not coins or time. Say and copy your new words before sorting them.')],
    [plan('Plan a short sports report|Choose a headline, then answer who, what and where.|Headline · Who? · What happened? · Where?|Relay Race Ends · two teams · close finish · school track|A news report tells what happened. Pick four words from the box and write your own details.'),
     sort('Break an alphabet tie|All three words start with r. Which letter decides?|r[a]t · r[u]n · r[e]d|r[a]t · r[e]d · r[u]n|Compare a, e, u. On the workbook, write each word’s rank beside its original spot.')]
  ],
  3: [
    [sound('Find two ways to spell each long vowel|Say each pair. The vowel sounds the same within a pair.|r[ai]n · g[a]m[e] · b[oa]t · h[o]m[e]|long a: ai or a_e · long o: oa or o_e|The final e is quiet in game and home but belongs in the spelling.')],
    [clue('Read for the kind of word the story needs|Which choice names a person who can teach a team?|The ___ showed us a new play.|The [coach] showed us a new play.|A coach is a person. Read around each blank, then listen for the long vowel in the words you circle.|coach / goal / awake'),
     change('Notice a past tense that changes inside|Compare today with yesterday. What letters changed?|Today I sp[ea]k.|Yesterday I sp[o]k[e].|Spoke is an irregular past form. Do not add -ed to speak.')],
    [clue('Match a short sign to its purpose|What should a sign say if it asks people to lift their hands?|___ your hand here.|[Raise] your hand here.|The sign needs an action. Read the whole sign after you put in the word.|raise / alone / most'),
     clue('Read the map clue|What tells how a distance on a map compares with real distance?|map · distance · ___|map [scale]|Say and copy your new words, then match a word to the clue in each sentence.|scale / police / vote')],
    [plan('Build a goal and a plan|Pick one skill you really want to learn.|My goal · What I can do · How I will know|play a song · practice after school · play it without stopping|Turn your plan into sentences and use at least four words from the box.'),
     change('Check the spelling of long a|Both versions may sound alike. Which spelling matches the word you know?|tr[a]l[e]|tr[ai]l|Trail uses ai inside the word. Compare with the list rather than guessing from sound alone.')]
  ],
  4: [
    [sound('Spot the teams for long e and long i|Say the vowel, then notice how many letters spell it.|wh[ee]l · n[igh]t|ee = long e · igh = long i|Listen first, then look for the whole letter team, not just its first letter.')],
    [clue('Use a clue in the car-wash story|Which action clears water off a window?|We will ___ the window with a cloth.|We will [wipe] the window with a cloth.|Wipe is something you do. Say the completed sentence; then read the story again to hunt for long e and i.|wipe / high / street'),
     change('Make an adjective with -y|Join the ending. How does the new word describe a day?|wind · [+ y]|[windy] day|Wind names something. Windy describes what the day is like.')],
    [change('Put missing vowels back|Say the known word, then place its vowel and final e in the empty spaces.|k_t_|k[i]t[e]|The i and final e work together. Use the lesson list when a blank could have more than one spelling.'),
     sort('Match words to a math picture|A park is one mile wide and twice as long. What remains to find?|width: 1 mile · length: twice as much|1 by 2 · [area] counts the squares inside|Copy the new math words, then decide whether each blank names a unit, a comparison or space inside. The worktext numbers still need your own reading.')],
    [plan('Make a fundraising poster easy to read|Decide what readers should know before they walk past.|Event · Where or when · Why help?|Car wash · school lot · help fund a trip|Use four words from the box in your own poster. Keep the most important details easy to spot.'),
     sort('Check dictionary guide words|Choose the word that falls between the guides.|easy · edge? · elf|ea… · [ed…] · el…|After the shared e, compare a, d and l. The entry ed comes between the two guides.')]
  ],
  5: [
    [sound('Same sound, different spelling|Say the vowel in these words. Which letters spell it each time?|m[oo]n · gr[ew] · bl[ue] · fl[u]t[e]|oo · ew · ue · u_e|These words share a vowel sound. Save the exact letter pattern in your memory when you write each word.')],
    [clue('Tell what the review is talking about|Which choice tells when lunch happens?|We ate lunch at ___.|We ate lunch at [noon].|The word fits the time clue. In the review, circle other words with the same vowel sound, even if their letters differ.|noon / clue / move'),
     change('Use un- to change the meaning|Add un- to reverse an action.|pack: put things in|[un]pack: take things out|Un- can reverse an action or mean not. Keep the base word intact here.')],
    [change('Solve a clue, then take only the requested letters|Practice with a new clue: a color like the sky. Take the first two letters.|sky color · take letters 1 and 2|[bl]ue · keep [bl]|On your page, collect only the marked positions. Keep them in order to read the riddle.'),
     clue('Match a science word to its meaning|Which new word names water droplets on grass in the morning?|tiny drops on grass at sunrise|[dew]|Copy each science word, then point to the words in the definition that prove the match.|dew / dune / root')],
    [plan('Summarize a movie without listing every scene|Pick a character, a problem and how it ends.|Who and what they want · Problem · Ending|a detective · a puppy is missing · the puppy comes home|Use at least four box words. Choose a movie you know, not this example.'),
     change('Repair a spelling by checking the vowel team|Say true and compare both written choices.|tr[ew]|tr[ue]|True ends in ue. Ew makes a similar sound in grew, so you have to check the word itself.')]
  ],
  6: [
    [sound('Keep the double consonant at the end|Say one ending sound. Count how many letters write it.|hi[ll] · pa[ss] · pu[ff]|hill: ll · pass: ss · puff: ff|Listen once, then check the letters visually. In hill, two l letters write one end sound.')],
    [clue('Complete the cookout sentence|What action keeps a cup from being empty?|Please ___ the cup with juice.|Please [fill] the cup with juice.|Read the whole sentence and keep both l letters. Find more double endings in the cookout passage.|fill / grill / smell'),
     change('Choose an ending by counting what you compare|Compare two towers, then pick the top one of three.|tall · two towers · three towers|tall[er] · tall[est]|Use -er for two and -est when picking the tallest from three or more.')],
    [sort('Make crossword letters agree at the crossing|A new mini crossword: hot drink, tea; animal, cat. Which letter can they share?|t · e · a / c · a · t|te[a] crosses c[a]t at a|Check clue, length and the shared square. If it does not agree, revisit your word.'),
     clue('Tell a land feature from a temperature|Copy the new words, then match a definition by meaning.|a steep rock face|[cliff]|A cliff is a land feature. Chill names coldness, not a place.|cliff / chill / mass')],
    [plan('Show what a summer activity feels like|Pick one activity and add one detail you can smell, see or hear.|Activity · What I did · One sense detail|picnic · filled a basket · smelled the grill|Make your own description and check that at least four box words fit naturally.'),
     sort('Read the labels in a dictionary entry|What do n. and v. tell you about the same spelling?|pack, n. · pack, v.|[n.] a bundle · [v.] put things in a container|Read the label next to the exact meaning. A single word can do more than one job.')]
  ],
  7: [
    [sound('Keep the final -le together|Say both beats. Look at the last two letters.|ta · b[le] / puz · z[le]|table · puzzle|The last beat is weak. Write the ending le even when it does not sound like a long e.')],
    [clue('Follow the clue in the passage about the West|What do you sit on when you ride a horse?|The rider sat on the ___.|The rider sat on the [saddle].|Use the clue before comparing word endings. In the sound hunt, say the last beat aloud.|saddle / cattle / pebble'),
     change('Join two meanings into one new word|Find a word that belongs before light to name light from the moon.|moon · light|[moon][light]|Both pieces are real words. Join them with no space, then check the new meaning.')],
    [change('Spot a smaller word inside a longer word|Find the exact letters for can in a word that fits: We lit the ___.|We lit the ___ · can|[can]dle|First check the sentence, then find the small word in the same order, without rearranging.'),
     clue('Use a story clue to pick a new spelling word|Which word fits a place with stone towers and a moat?|A drawbridge led to the ___.|A drawbridge led to the [castle].|Copy each word carefully. Then choose the word that fits the setting.|castle / maple / battle')],
    [plan('Describe one small scene in nature|Choose a spot, then zoom in on one thing you notice.|Where? · What is there? · What changed?|pond · pebble · a ripple spreads|Write your own scene and check that you used at least four box words.'),
     change('Repair a flipped ending|Compare the last two letters to the pattern.|map[el]|map[le]|The letters are not missing; they are out of order. Read the ending again after you fix it.')]
  ],
  8: [
    [sound('Find the double letter inside the word|Tap twice for the two written letters, then read the word naturally.|ra[bb]it · ha[mm]er|ra b b it · ha m m er|Do not add an extra spoken sound. Keep both letters when you write.')],
    [clue('Follow a shopping clue|Which item closes a jacket with a pull?|The ___ on the jacket got stuck.|The [zipper] on the jacket got stuck.|The jacket clue tells you what fits. Look for more pairs of repeated letters in the story.|zipper / dollar / dinner'),
     change('Double, then add a comparison ending|In a one-beat word like big, one vowel and one last consonant come before the ending.|bi[g] · + er / + est|bi[gg]er · bi[gg]est|Copy the final g before adding -er or -est. Try the same check with the workbook’s short words.')],
    [sort('Match the same relationship|What does a pencil do? Find the tool that does the second job.|pencil : write · ___ : cut|pencil : write · [scissors] : cut|Both are tool-to-job pairs. Say the relationship out loud before testing a word.'),
     clue('Find what belongs in the science group|Copy the words, then look for the group name.|whale · rabbit · dog|[mammal]|All three are examples of the same group. Read your workbook group before picking the label.|mammal / pulley / litter')],
    [plan('Give a friendly letter a beginning and ending|Choose a person and one thing you want to tell them.|Greeting · News or question · Closing|Dear friend · I am getting better at soccer. · Your friend|Build your own letter and include four box words.'),
     sound('Hear the two beats before choosing the break|Say napkin slowly; touch a tile for each beat.|napkin|[nap] · [kin]|Each beat has a vowel sound. Compare the printed divisions by reading each part.')]
  ],
  9: [
    [change('Let the ending take the silent e’s place|Start with a word that already ends in silent e.|mak[e] · + ing|mak[ing]|Drop just the silent e before -ing. For -ed on a base ending in e, adding just d gives the same result as dropping e and adding ed.')],
    [clue('Use context to pick the right verb form|After was, which choice describes an action in progress?|The sun was ___ over camp.|The sun was [shining] over camp.|Was shining tells what was happening. In the passage, say each new ending as you check it.|shining / hoped / hiked'),
     change('Find the base, then build a different form|Unpack a past action before making an ongoing action.|joked · take off d to find joke|jok[e] · replace e with [ing] → joking|Restoring the base first helps you see which e you need to drop.')],
    [sound('Read the tongue twister slowly first|Look for a word whose beginning keeps the repeated sound going.|Sam kept ___ silly songs.|Sam kept [singing] silly songs.|The missing word has to make sense and keep the repeated start. Try reading it slowly, then normally.'),
     sort('Put art words where the action fits|Copy each word. Think about what happens to clay first.|soft clay · shape it · heat it|[shaping] before firing|Choose the word that names the action at that point in the paragraph.')],
    [plan('Give an invitation the details a guest needs|Pick a real or imaginary party. Make a quick plan.|What? · When? · Where?|art party · Saturday at two · at my house|Use your own details and at least four spelling words. A guest should know when and where to come.'),
     change('Remove an extra silent e|Find the base have and check what happens before -ing.|hav[e]ing|hav[ing]|The e belongs in have, but not in having. Cross out just one letter.')]
  ],
  10: [
    [sound('Hear one sound written oi or oy|Say both words. Where does the sound come in each?|c[oi]n · t[oy]|coin: inside · toy: at the end|Oi often comes inside and oy often comes at the end of a word or part. Check the exact word.')],
    [clue('Read the action and result together|What can you add to a score in a game?|Our team earned one more ___.|Our team earned one more [point].|A point changes a score. On the hunt, look for oi and oy spellings of the same sound.|point / voice / noise'),
     change('Keep the whole base before -ing|Compare the joining rule to the silent-e rule from the last lesson.|enj[oy] · + ing|enj[oy][ing]|The y is part of oy in enjoy. Do not drop it as if it were silent e.')],
    [change('Fill the spaces with the vowel team|Think of the word for a round piece of money.|c__n|c[oi]n|Put both letters of the sound in their spaces. Some workbook words need an extra vowel elsewhere.'),
     clue('Match a new word to its science clue|Which word names the ground plants grow in?|dirt in which plants grow|[soil]|Say and copy each new word, then read the whole definition.|soil / oyster / poison')],
    [plan('Write the most important sports news first|Pick a result, then find one moment that helps explain it.|Headline · Result · Key moment|Close Game · team won by a point · teammate passed the ball|Use four box words in a report you write yourself.'),
     sort('Sort by beats, then alphabetize each pile|Read the words before looking at their length.|coin · enjoy · boil|one beat: [boil], [coin] · two beats: [enjoy]|Clap the beats first. Then compare first letters inside each pile.')]
  ],
  11: [
    [sound('Hear the sound in out and owl|Say the vowel sound before you look at its two spellings.|sh[ou]t · cl[ow]n|same sound · two spellings|Both ou and ow can write this sound. Use the spelling list to check which belongs in a word.')],
    [clue('Follow a building clue|Which word names a tall structure you can climb?|We climbed the ___ to see the town.|We climbed the [tower] to see the town.|The meaning selects a noun. When hunting for the sound, read each word out loud; ow can sound different in other words.|tower / about / around'),
     change('Test both ways to make a compound|Which partner makes a word meaning the land or scene behind something?|back · ground or out?|[back][ground]|Read the two parts, then ask which meaning the finished word has. The other combination may be a word too.')],
    [sound('Use the rhyme and read it back|What rhymes with sound and fits the clue?|sound · The ball rolled on the ___.|s[ound] · gr[ound]|The ending sounds match; the meaning tells you which word belongs.'),
     sort('Use the right pair in a measurement sentence|Copy the new words, then decide which two belong together.|measuring how heavy something is|[ounce] · [pound]|Both measure weight. Read both blanks before deciding which word goes in each spot.')],
    [plan('Write a nature poem with an image from the senses|Start with a sound or a picture from outside.|What I notice · One strong detail|wind · leaves tumble down|Break your ideas into short lines. Use four box words; not every poem has to rhyme.'),
     change('Keep the sound but repair the letters|Say about. Check how the middle sound is written.|ab[ow]t|ab[ou]t|The sound is right in both. Only ou matches the spelling of about.')]
  ],
  12: [
    [sound('Find the vowel in saw and caught|Say both words. Notice the letters around the vowel.|s[aw] · c[au]ght|aw in saw · au in caught|Compare with the workbook’s target sound. Some speakers say these vowels differently from other short vowels; use the printed pattern too.')],
    [clue('Use a winter clue to pick a word|Which word tells when the sun first comes up?|We saw the sunrise at ___.|We saw the sunrise at [dawn].|Sunrise is the clue. When searching the passage, look for the target sound as you say each word.|dawn / frost / storm'),
     change('Put an action in the past|Use yesterday as a clue. Add the ending to the whole base.|walk · add -ed|walk[ed]|Add -ed here; the base stays whole. Some -ed words add a new beat, as in frosted.')],
    [clue('Use more than one clue to solve a riddle|What can be bright, warm and high in the sky?|bright · warm · in the sky|the [sun]|Check every clue. A word that fits only one is not enough.|sun / frost / straw'),
     sort('Match made-of relationships|Complete the new pair: a pot is made of clay; a table may be made of what?|pot : clay · table : ___|pot : clay · table : [wood]|Say “is made of” twice. Then use that same relationship in your workbook analogy.')],
    [plan('Turn winter details into a description|Choose what you can see and feel on one winter day.|Place · What I see · What I feel|yard · white frost · cold fingers|Use at least four box words in your own description.'),
     sort('See what job the word does in a sentence|Compare prey in two sentences.|The owl found its prey. · Owls prey on mice.|[noun]: prey is the animal · [verb]: prey is the action|The word’s job can change with the sentence. Ask what it names or what it does.')]
  ],
  13: [
    [sort('Separate two meanings of one sound|Say sea and see. Which meaning belongs to each spelling?|water in the ocean · look with your eyes|[sea] = ocean · [see] = look|They sound the same but have different spellings. Read the meaning before choosing one.')],
    [clue('Fix a sound-alike by reading past it|Which spelling names a striped insect?|A ___ landed on the flower.|A [bee] landed on the flower.|They sound the same. The word bee names an insect; be is a verb.|be / bee'),
     change('Replace the wrong meaning, not the sound|A sound-alike is in the wrong spot. Ask: is this a number or a direction?|We have [to] coats.|We have [two] coats.|Two counts the coats. To does a different job in a sentence.')],
    [sort('Give each blank its own meaning clue|One is a direction word and one is a number.|I sent ___ cards ___ my friend.|I sent [two] cards [to] my friend.|Find the clues for both blanks. Then reread the sentence from the start.'),
     clue('Do the same with math words|Which spelling means a small unit of money?|a penny is one ___|a penny is one [cent]|Copy the math words, then use the math meaning, not just the sound.|cent / sent / scent')],
    [plan('Put campsite jobs in a useful order|What needs to happen first, next and last?|First · Next · Last|clear a spot · put up the tent · check the ropes|Use four box words, and check each sound-alike against what you mean.'),
     change('Find a common word with the right meaning|In this sentence the last word means correct.|Your guess is [rite].|Your guess is [right].|Right means correct here. A rite is a ceremony; both spellings can be words.')]
  ],
  14: [
    [change('Show what an apostrophe replaces|Say two words, then say the short form.|do · n[o]t|do[n’t]|The apostrophe marks the missing o. It is not a space between the original words.')],
    [clue('Expand a contraction before you fill the blank|Replace the short form with you are to check if it fits.|I think ___ ready to go.|I think [you’re] ready to go.|You are ready makes sense. Your means belonging to someone and does not fit here.|you’re / your'),
     change('Hunt for the missing letters|Look for the exact spot where the short form leaves letters out.|I · am|I [’]m · the a is missing|To check any contraction in the passage, expand it into two words and point to what dropped out.')],
    [change('Switch the order before joining|Change a question opening to the order you can contract.|Are we? · we are|we [’]re|Start with we are, not are we. The apostrophe stands for the a in are.'),
     clue('Read a contraction in context|Which short form expands to it will?|I think ___ rain tomorrow.|I think [it’ll] rain tomorrow.|Say and copy the words first. Expand the contraction in the whole sentence to check that it works.|it’ll / it’s')],
    [plan('Write a quick picnic invitation|Pick a place and time. Choose one contraction that sounds natural.|Where · When · What to bring|park · Sunday · bring a snack|Use four box words in your own invitation. Expand each contraction once to check it.'),
     sound('Hear the vowel in the short form|Say I slowly and listen to the vowel name you hear.|I · I’m|I = long i [ī]|Use the workbook’s pronunciations and symbol guide, rather than copying the first vowel letter you see.')]
  ],
  15: [
    [change('Save a tricky spelling in your memory|Say the word. Notice the part that sound alone may not tell you.|d[one]|cover it · write it · compare d[one]|Say done, not doan. Look for the tricky letters, then try it with the spelling covered.')],
    [clue('Read around a blank for a meaning clue|What action means finding out something new?|We will ___ how to make a kite.|We will [learn] how to make a kite.|The word fits after will. Then check all the letters against the list.|learn / done / earth'),
     change('Add a prefix without changing the base|What word means the opposite of safe?|safe · + un-|[un]safe|Un- goes at the front. Keep every letter of safe.')],
    [tiles('Make a word from a letter bank|Pick and rearrange letters. Try two or more tiles in this practice. On the workbook, make four or more smaller words for each large word.|other|[o][r]|Use each tile at most once. You can leave tiles in the bank and put them in any order.'),
     clue('Match a shape description|Copy the shape words, then use their sides to decide.|three sides · three corners|[triangle]|Trace the sides to check the count. Then choose the shape name with that property.|triangle / square / circle')],
    [plan('Tell what makes an artwork interesting|Look at a real picture or object you like. Find a detail worth pointing out.|What it is · Part I notice · Why I like it|a drawing · bright green lines · it looks like wind|Use at least four box words in your own description.'),
     change('Compare the tricky middle to the model|Find one letter that changed in this spelling.|favor[e]te|favor[i]te|The middle vowel is easy to miss when you speak quickly. Check it against favorite in the word list.')]
  ],
  16: [
    [sound('Hear all three letters in a blend|Say each word slowly. Tap once for each letter at the start.|[spl]ash · [spr]out · [str]ing|s · p · l / s · p · r / s · t · r|A blend keeps the sounds of its letters. Read all three and keep them in order when you write.')],
    [clue('Read for the action in the Alaska story|What can a seed do when it starts to grow?|The seed began to ___.|The seed began to [sprout].|The seed clue gives you a verb. Next, hunt for words that start with spl, spr or str, not just s.|sprout / stream / stripe'),
     change('Keep the blend when you add -ing|Start with the whole action word. Attach -ing at the end.|[spr]ay · + ing|[spr]ay[ing]|Spr stays at the front. Nothing drops from spray before -ing.')],
    [tiles('Make small words from spring|Tap or drag letters into any order. On this page, each small word needs at least three letters.|spring|[s][i][p]|Use each letter at most once in a word. The letters do not have to stay in spring’s order.'),
     clue('Match an art word to an action|Say and copy each art word before looking for its clue.|Brush your fingers across guitar strings.|[strum] the guitar|An action clue names what someone does. Check the beginning blend when you write it.|strum / stripe / spray')],
    [plan('Describe a place with details a reader can picture|Pick somewhere you visited and find one detail to zoom in on.|Where? · What I saw · What I did|a creek · a fish splashed · I watched from a rock|Write about your place and use at least four box words that fit.'),
     sort('Choose the exact dictionary meaning in a sentence|What job does stream do in each example?|a cold stream · tears stream down|[noun] a small river · [verb] flow|Find the entry with that job and meaning. Then copy its printed definition number, not every number in the entry.')]
  ],
  17: [
    [sound('Hear s, then look at the letters|Touch each letter that makes the s sound in these words.|[s]un · [c]ity · [s]pi[c]e|sun: one · city: one · spice: two|C often sounds like s before e, i or y. Check each sound in the whole word.')],
    [clue('Read for the name of a thing in the sentence|Which word names food you can serve in a bowl?|We ate a bowl of ___.|We ate a bowl of [rice].|Check both meaning and the s sound. On the sound hunt, a word might spell that sound with s or c.|rice / face / place'),
     change('Drop final e before adding -y in these words|Start with a word ending in ce.|ic[e] · + y|ic[y]|The y takes the e’s place. C can still have the s sound before y.')],
    [change('Test s and c one blank at a time|Listen for two s sounds in space. Try a letter at each end.|_pa_e|[s]pa[c]e|C before e can sound like s. Check both choices against the known spelling.'),
     clue('Pick the science word that names what you study|Which word belongs in a sentence about studying plants and rocks?|We study plants and rocks in ___.|We study plants and rocks in [science].|Say and copy each word. Check both spelling and meaning when you place it.|science / cell')],
    [plan('Describe a meal with a useful detail|Choose one dish and tell what it tastes or smells like.|Dish · A taste or smell · Why I like it|rice · a little spice · warm and delicious|Write your own description with at least four words from the box.'),
     change('Replace the wrong spelling for a sound|Listen to the end of spice, then check the word list.|spi[s]e|spi[c]e|The sound did not change. The spelling uses c before the final e.')]
  ],
  18: [
    [sound('Find j, g or ge for the same sound|Compare the first sound of jam and gem with the last sound of large.|[j]am · [g]em · lar[ge]|one j sound · three written patterns|G often sounds like j before e, i or y. Look at the whole word to check.')],
    [clue('Read the words next to the blank for its job|Which word can describe the size of a box?|We carried a ___ box to the stage.|We carried a [large] box to the stage.|A describing word belongs here. In the sound hunt, test the j sound, not just the letter j.|large / joke / wage'),
     change('Make the word for someone or something that does it|Start with joke and an ending that begins with e.|jok[e] · + er|jok[er]|One e is enough. Drop the base’s final e before you add -er.')],
    [sort('Use the crossing letter to test a clue|In this new mini crossword, joke and jar both touch the same first square.|funny story: _oke · container: _ar|[j]oke · [j]ar|The shared j must fit both clues and both lengths. Use every crossing as a check.'),
     clue('Identify the related social studies word|Copy the new words, then name the connection in the group.|job · work · money earned|[wage]|A wage is money paid for work. Point to the clue that proves your choice.|wage / general')],
    [plan('Show the order of a talent-show act|Choose something you would perform, then write what the audience would see.|Start · Main action · Finish|walk onstage · tell a joke · bow|Use your own plan and four box words.'),
     sort('Alphabetize beyond the first letter|Compare only the first place the words differ.|ja[m] · je[t] · jo[b]|j[a]m · j[e]t · j[o]b|When first letters match, move to the next letter. Keep comparing until you find a difference.')]
  ],
  19: [
    [change('Turn one into more than one|Check the letter before y. Is it a consonant?|one pupp[y] · more than one|many pupp[ies]|After a consonant, y usually changes to ies. After a vowel, as in toy, simply add s.')],
    [clue('Check whether the sentence needs one or many|Which word matches the number three?|Three ___ ran to their mother.|Three [puppies] ran to their mother.|Three tells you to use the plural. If there is only one, keep the singular form.|puppy / puppies'),
     clue('Match the baby to the grown animal|Which word names a young cat?|grown cat · young ___|young cat = [kitten]|Use the animal meaning first. Then check whether the question asks for one baby or several.|kitten / puppy / pony')],
    [clue('Use number clues on signs and posters|Which choice names more than one coin?|Bring two ___ to the game.|Bring two [pennies] to the game.|Two beats any guess based on sound. Look for number clues in the whole poster.|penny / pennies'),
     change('Switch between one farm animal and several|Read both blanks before you choose their order.|many pon___ · one pon_|many pon[ies] · one pon[y]|Write the new words first. Then look for the number in each blank to decide which form belongs.')],
    [plan('Make a farm to-do list with action words|Choose jobs you would like to do.|First job · Second job · Third job|feed a pony · count pennies · brush the puppies|Choose your own jobs and use at least four words from the box.'),
     change('Check the letters where y changes|Find puppy first. What ending should follow its second p?|pupp[es]|pupp[ies]|Change y to ies, not just es. Read the corrected word in its sentence.')]
  ],
  20: [
    [change('Capitalize a day, not an ordinary time word|Compare a named weekday with a time word.|monday · morning|[M]onday · morning|A day of the week is a name. It starts with a capital even inside a sentence.')],
    [clue('Follow the weekday order in the passage|Which day comes right after Monday?|Monday · ___ · Wednesday|Monday · [Tuesday] · Wednesday|Say the surrounding days in order. When hunting for letters in the passage, use the printed clue to know what to look for.|Tuesday / Friday / morning')],
    [sound('Hear the clue without copying its spelling|Say sun. Which day name starts with that sound?|sun · ___day|[Sun]day|Keep the capital and the full day name. A sound clue does not always use the same letters as its answer.'),
     clue('Match a time word to a meaning|Which word means the time that has not happened yet?|not yesterday or today · still to come|[future]|Copy each word first, then look for whether the meaning points to past or future.|history / future / later')],
    [plan('Make a schedule a reader can scan|Give each line a day, a time and an activity.|Day · Time · Activity|Monday · afternoon · read a book|Choose your own activities, use four box words, and start each weekday with a capital.'),
     change('Repair a day name without losing its capital|Say the small base word at the start of Sunday.|S[o]nday|S[u]nday|Think sun + day, then check both the vowel and the capital.')]
  ],
  21: [
    [change('Give each month its capital and its whole spelling|Say the name in beats, then write it once.|sep · tem · ber|[S]eptember|Put the capital at the start, then use the beats and the word list to check all the letters.')],
    [sort('Find a month from its neighbors|Put one month between the two you already know.|April · ___ · June|April · [May] · June|Use the order of the year and the season clues. Start every month with a capital.'),
     change('Shorten a month name to the workbook’s form|Keep its first three letters, then add the dot.|[Feb]ruary|[Feb].|An abbreviation is a short form. For this workbook exercise, keep the capital and put a period at the end.')],
    [sound('Listen for a rhyme, then check the capital|Which month has the final sound of June’s rhyme tune?|tune · say the ending sound|t[une] · J[une]|Listen, select the month that fits the sentence, then spell the name with its capital.'),
     clue('Choose the word that describes part of the year|Say and copy the new words; then match the meaning.|spring · summer · fall · winter|each is a [season]|Each is a part of the year, not a single date or a calendar.|season / calendar / date')],
    [plan('Describe the season, not just its name|Pick a favorite season and make a note about what changes.|Season · What changes · What I do|autumn · leaves turn gold · I walk outside|Use four box words. Capitalize month names; an ordinary season name does not need a capital mid-sentence.'),
     change('Spot a quiet letter in autumn|Say the word, then check the last two letters in print.|autum[m]|autum[n]|The n is quiet in autumn. Use the exact printed spelling, not just the sounds you hear.')]
  ],
  22: [
    [change('Check capitals, spaces and the apostrophe|Treat the holiday as a name with two words.|mother’s day|[M]other’s [D]ay|Capitalize both words here. Compare the exact name for spaces and the apostrophe before s.')],
    [clue('Use the holiday clue before choosing a name|Which named holiday begins the calendar year?|January 1 · the start of a new year|[New Year’s Day]|Match the event or date clue. Then copy the full holiday name from the lesson, with its punctuation.|New Year’s Day / Halloween / Earth Day')],
    [clue('Match a picture by its strongest clue|You see a jack-o’-lantern and costumes. Which name belongs?|pumpkin lantern · costumes|[Halloween]|Use two picture clues if one could fit more than one holiday. Check the exact name’s spelling.|Halloween / Thanksgiving / Valentine’s Day'),
     sort('Match a sentence to what the holiday celebrates|Copy the full names first; then use a specific clue.|light a menorah over eight nights|[Hanukkah]|Saying the word helps, but the event clue identifies the name. Compare the letters to the list.')],
    [plan('Write about what you really do on a holiday|Pick an activity, a person or a place you want to describe.|Holiday name · My activity · One detail|Thanksgiving · share a meal · set out the plates|Write about holidays you know, and use four names from the box with their capitals and punctuation.'),
     change('Catch a dropped letter|Say Halloween, then compare both copies with the model.|Ha[l]oween|Ha[ll]oween|One l sound is spelled with two l letters here. Keep the capital H.')]
  ],
  23: [
    [sound('Keep both consonants at the end|Stretch the last two sounds. What is the last letter?|co[ld] · gi[ft]|l + d · f + t|Both letters belong. Say the final sound softly if it is hard to hear, then write the full pair.')],
    [clue('Use what the word does in the story|What noun means something you give someone?|We wrapped the ___ in paper.|We wrapped the [gift] in paper.|Use the meaning, then check the final f and t.|gift / wild / cold'),
     change('Make a noun for a quality|Add -ness to an adjective that describes something.|kind · + ness|kind[ness]|Kind describes a person. Kindness names the quality. Keep the base word here.')],
    [sort('Find the opposite, not a word with a similar sound|Picture how fast two animals move.|slow · opposite of slow|slow · [swift]|An antonym points the other way in meaning. Say both words in the same sentence frame to test them.'),
     clue('Match the art word to how it is used|Copy the words, then choose the tool that gives clay a shape.|press clay into a shape|a [mold]|Read whether the blank needs a thing or an action before choosing.|gold / mold')],
    [plan('Summarize the part a reader needs to know|Remember the main character’s goal and the most important result.|Character · Problem · What changed|a young artist · lost a gift · made a new one|Use at least four box words in your own book or movie summary.'),
     sort('Find the usual job of a word|Test the word in a phrase before looking at the dictionary label.|a gift · to gift something|[noun] a thing · [verb] an action|A word can have more than one job. Use the printed entry and the job the exercise asks for.')]
  ],
  24: [
    [sound('Hear the extra s at the beginning|Say the beginnings in order, then look at their spelling.|[qu]een · [squ]eeze|qu = kw · squ = skw|Keep q and u together here. In squ the s goes right before them.')],
    [clue('Find out who or what the story means|Which word names a royal person?|The ___ walked into the palace.|The [queen] walked into the palace.|Choose by meaning. In the sound hunt, tell qu apart from squ by the extra s at the start.|queen / quiet / squeeze')],
    [sort('Find what all the words in a group share|What belongs with whisper and silent?|whisper · silent · ___|[quiet] goes in the sound group|Say the group’s idea to check the choice. Quiet and quite use their last two letters in a different order.'),
     clue('Look for the whole an amount is part of|Copy the measurement words, then compare the meanings.|one of four equal parts|a [quarter]|Four quarters make a whole. Check the size or number clue before you fill the blank.|quarter / quart')],
    [plan('Build a tiny story with a change|Pick a character, give them a problem, then choose what they do.|Character · Problem · Choice or ending|a queen · a missing key · asks a friend to help|Write a new story of your own using four box words.'),
     sound('Listen to the first beat only|Say a two-beat word and stop after the first beat.|queenly · queen / ly|qu[ee]n · long e [ē]|Find the first vowel sound, not every vowel letter. Check the workbook’s pronunciation key for the symbol.')]
  ],
  25: [
    [sound('See the letter you cannot hear|Read one word with kn and one with wr.|[k]nee · [w]rist|hear n in knee · hear r in wrist|Keep the silent k or w when writing the word. Sounding it out won’t tell you everything.')],
    [clue('Read for the action, then check the silent start|Which word tells what someone did with a pen yesterday?|I ___ a note yesterday.|I [w]rote a note yesterday.|Wrote is past tense, and w is silent. Look for exact kn and wr beginnings in the other story words.|wrote / wrap / know')],
    [clue('Name the object the clue describes|Which word means the round piece you turn to open a door?|round · on a door · turns|[k]nob|Fit all the clues, then add the silent letter that the spoken clue does not tell you.|knob / knot / knee'),
     sort('Decide which form of write fits the sentence|Read for when it happened and for helper words.|I write today. · I have ___ a note.|I have [written] a note.|After have, written fits here. Say and copy each word first so you can compare its full spelling.')],
    [plan('Write a knight’s journal in first person|Imagine one day and use “I” to tell what happened.|When · What I did · How I felt|at dawn · I rode to the gate · I felt brave|Use your own event and at least four box words, including their silent letters.'),
     sound('Match pronunciation, then check meaning|The dictionary’s pronunciation does not show every written letter.|sounds like “no” · means to understand|[k]now|Use pronunciation to narrow the choices, then use meaning to separate words that sound the same.')]
  ],
  26: [
    [sound('Find what lf, mb and tch write in these words|Read the examples and compare the written teams.|ha[lf] · thu[mb] · ca[tch]|half: /f/ · thumb: /m/ · catch: /ch/|The l in half and b in thumb are quiet. Not all lf words work that way: hear l in shelf.')],
    [clue('Follow a kitchen action, then find the pattern|Which choice names the action of going up a stool?|I will ___ up to the counter.|I will [clim][b] up to the counter.|The sentence needs a verb. On the hunt, look at the written teams, even when a letter is quiet.|climb / crumb / shelf')],
    [clue('Use the place clue in a question|What flat board holds books against a wall?|books sit on a ___|[shelf]|Use the whole description. Say shelf and keep the l you hear in this word.|shelf / half / scratch'),
     clue('Match an animal word to its definition|Say and copy the new words. Which one means a young sheep?|a young sheep|[lamb]|The animal clue selects the word. Remember the b even though it is silent.|lamb / calf')],
    [plan('Write food directions in an order someone can follow|Choose a snack and check what the reader needs first.|Gather · Make · Serve|bread and cheese · put them together · slice and serve|Use at least four box words and put each action before anything that needs it.'),
     change('Write all three letters in the ch team|Say kitchen, then look at the middle team.|ki[ch]en|ki[tch]en|Tch is one way to write the ch sound. In kitchen, include the t from the printed model.')]
  ],
  27: [
    [sound('Hear the shared air sound, then spot its spelling|Point to the letters that change while the sound stays.|f[air] · c[are] · b[ear]|air · are · ear|Say each whole word. Ear has a different sound in hear, so check the word, not just the letters.')],
    [clue('Read what the fair advertisement asks you to do|Which sound-alike means to put clothes on?|Please ___ comfortable shoes.|Please [wear] comfortable shoes.|Clothes are the clue. On the sound hunt, notice air, are and ear when they make the target sound.|wear / where'),
     ],
    [sort('Match the sound and the meaning at once|Use the bold word as a sound clue, then read the whole sentence.|The bus fare takes us to the ___.|fare = price · [fair] = event|They sound the same. Pick the spelling that names the event, not the price.'),
     clue('Follow an animal clue in a science sentence|Copy the science words. Which name means an adult female horse?|a female horse with her colt|[mare]|The clue colt points to a horse. Check the exact letters before writing.|mare / hare / lair')],
    [plan('Make an advertisement someone can act on|Choose an event, a reason to go and the details a visitor needs.|What and where · Reason to go · When|school fair · live music and games · Saturday|Use four box words and put the place and time where a visitor can find them.'),
     sort('Use guide words like two alphabet fences|Try a new pair of guide words.|branch · breeze? · brick|bra… · [bre…] · bri…|All start with br, so compare a, e and i. Check that the word is after the first and before the last.')]
  ],
  28: [
    [sound('Compare two vowel-plus-r sounds|Read fork and turn. Then compare turn, bird and her.|f[or]k · t[ur]n · b[ir]d · h[er]|or sound in fork · ur sound in turn, bird, her|Listen to the vowel with r. More than one spelling can make the same sound.')],
    [clue('Use a comparison clue in the sentence|Which word means least good of all the choices?|Of all the days, that was the ___ one.|Of all the days, that was the [worst] one.|Of all points to the strongest comparison. Hunt for the target r sounds by saying whole words.|worst / dirt / door'),
     change('Use re- to mean do it again|Add the prefix at the start without moving the rest.|read · + re-|[re]read = read again|Keep the original word together, then read the new word’s meaning.')],
    [sort('Track a word across a grid without skipping|In this small row, start at the f and trace right one square at a time.|t · f · o · r · k · p|t · [f] · [o] · [r] · [k] · p|Check the full order before circling. In the workbook, trace one straight direction at a time.'),
     clue('Link each science word to what it names|Say and copy each word. Which means a group of animals?|a group of cows moving together|a [herd]|The meaning chooses the word. Then check how it spells the sound before r.|fur / herd')],
    [plan('Write a sports moment in order|Choose one moment. Say what happened before and after it.|Before · What I did · What happened next|on the court · took a turn · scored|Use at least four box words in your own story.'),
     change('Remove a letter not in the model|Find the part after r. Is there an extra final letter?|sport[e]|sport|Compare with the model. Say the final t and stop; this word does not end in e.')]
  ],
  29: [
    [change('Make a compound without losing either word|Say the smaller words, then say the new word.|pop · corn|[pop][corn]|Both small words keep their letters. Read the joined word as one word.')],
    [clue('Use the meaning of both halves|What do you call the day someone was born?|the day of your birth|[birth][day]|The two meanings make the clue. In the hunt, check that both smaller parts are words in their own right.|birthday / moonlight / airplane'),
     change('Find a partner that makes a new meaning|The finished word names the place where the sea meets land.|___ · shore|[sea][shore]|Say the parts and the new meaning. Some combinations use real words but do not make a familiar compound.')],
    [change('Join the complete words in the sentence|Read both words before you put them together.|sea · shell|[sea][shell]|Keep the s in shell after sea. Do not add a space in this compound.'),
     clue('Use the science meaning of the whole compound|Say and copy the science words. Which names a tiny piece of snow?|a tiny crystal of snow|[snow][flake]|Separate the word into two pieces as a check. Match the meaning before you write it.|eardrum / snowflake / backbone')],
    [plan('Describe a habitat with a living thing in it|Pick a place. Notice something living and what it needs there.|Habitat · Living thing · Detail|shore · crab · hides under a rock|Write your own description with at least four box words.'),
     sort('Let one word go in two vowel groups|Say both parts of a compound before choosing a column.|snow · flake|sn[ow]: long o · fl[a]k[e]: long a|One compound can have two different vowel sounds. Add it to both columns when that happens.')]
  ],
  30: [
    [change('Read compounds in two chunks|Cover one part, name the other, then join them.|side · walk|[side][walk]|The smaller words stay in that order because the meaning depends on it.')],
    [clue('Test the whole place word in context|Which compound names a place where corn grows?|We looked across the ___.|We looked across the [corn][field].|Read the parts and the whole meaning. Hunt for other words that join two words into one.|cornfield / driveway / hallway'),
     change('Try a word before town|The full word names the center of a town or city.|___ · town|[down][town]|Choose a partner that makes a known compound, then read its whole meaning.')],
    [change('Fit two parts, then check their order|Which order makes the word for someone who fights fires?|fighter · fire|[fire][fighter]|Both words stay whole. Try reversing the order and listen for which one gives a known word.'),
     clue('Match a compound to a street feature|Say and copy each word; let its parts remind you of the meaning.|a light that tells drivers when to stop|[stop][light]|Match the definition first, then check both word parts against the model.|crosswalk / stoplight / railroad')],
    [plan('Give a reader a picture of where you live|Start outside. Choose a detail you might see on a walk.|Place · Thing I pass · One detail|my neighborhood · a crosswalk · a busy corner|Use any four box words that fit your own description.'),
     change('Fix one half of a compound at a time|Split the spelling at the place where the smaller words meet.|rail · r[ode]|[rail][road]|Rail was already correct. Use road, a path, not rode, an action in the past.')]
  ],
};

// The small "Challenge" box is a different task from filling the story blanks.
// These hunts use one new example so the child still scans the actual story.
const HUNTS: Readonly<Record<number, Method>> = {
  1: clue('Hunt for short a or short o|Say both. Which has the short a in map?|cake · cat|c[a]t|Cake has long a. Read each whole word before circling it.|cake / cat'),
  2: clue('Hunt for short e, i or u|Which word has a short e even though it uses two vowel letters?|peach · bread|br[ea]d|Do not circle every ea: in peach the e sound is long.|peach / bread'),
  3: clue('Hunt for long a and long o|Which vowel says its name?|cap · cape|c[a]p[e]|Sound comes first. The final e shows why cape, not cap, belongs.|cap / cape'),
  4: clue('Hunt for long e and long i|Which word has the long i you hear in five?|light · lift|l[igh]t|The i in lift is short. Try telling that difference in the story.|light / lift'),
  5: clue('Listen for the vowel in moon|Which word uses ew for that sound?|grew · glow|gr[ew]|Look for the same vowel sound even when the spelling is different, like moon or blue.|grew / glow'),
  6: clue('Hunt for two matching letters at the end|Which word ends in a double consonant?|bell · belly|be[ll]|Both have ll, but only bell has ll at the very end.|bell / belly'),
  7: clue('Listen for the last weak beat|Which word ends in the same weak beat as turtle?|little · light|litt[le]|Say the last beat rather than hunting for a strong vowel. Mark other words in your passage that end that way.|little / light'),
  8: clue('Check two conditions before circling|Which has two beats and a double letter in the middle?|bell · berry|be[rr]y|Bell ends with a double letter and has only one beat. Berry meets both conditions.|bell / berry'),
  9: clue('Look back to see if an e disappeared|Which word started from a base with final e?|jumping · smiling|smil[ing] ← smile|Restore the base first. Jump never had a final e; smile did.|jumping / smiling'),
  10: clue('Hunt for the sound, not just oi|Which word ends in the same vowel sound as boy?|joy · key|j[oy]|Listen first. The same sound sometimes appears as oi, as in coin.|joy / key'),
  11: clue('Check whether ow sounds like out|Say both words. Which matches the vowel in out?|snow · now|n[ow]|Ow does not always make the same sound. Check the whole word.|snow / now'),
  12: sound('Hear the sound in saw again|Read saw and dawn aloud, then compare the spelling.|s[aw] · d[aw]n|aw in both · au can also write the target sound|Look for a sound match in the description, not just the letter a.'),
  13: clue('Check a word for a sound-alike partner|Which spelling sounds like night but has a different meaning?|knight · light|[knight] = a person in armor|A different meaning and spelling make this pair homophones. Look for words with such partners in the passage.|knight / light'),
  14: change('Hunt for shortened pairs|Read the short form as two whole words.|can’t|can · n[o]t|Can’t joins can and not. Circle other words in the invitation that can expand like this.'),
  16: clue('Look for the whole beginning blend|Which begins with the three letters str?|start · stripe|[str]ipe|Start begins st, not str. Compare all three letters, even if the words feel similar.|start / stripe'),
  17: clue('Choose by the s sound, not the letter c|Which c sounds like s?|coat · cent|[c]ent|In coat, c sounds like k. Say each word first, then mark those with the lesson sound.|coat / cent'),
  18: clue('Listen for the j sound written with g|Which g has the same sound as j in jam?|gem · game|[g]em|The g in game is hard. Say the whole word aloud before marking it in the passage.|gem / game'),
  20: clue('Look for a word that tells when|In the phrase below, what tells when the child reads?|read a book tonight|[tonight] tells when|Ask “when?” as you read a schedule line. The activity and the time word do different jobs.|book / tonight'),
  24: clue('Hear qu or the extra s in squ|Which opening is the same as the one in squeeze?|quick · squid|[squ]id|Squ starts with s followed by kw. Quick starts with kw alone.|quick / squid'),
  25: clue('Hunt for a quiet k or w|In which word do you see a letter you don’t say?|knee · keep|[k]nee|Read the start aloud. In keep, you hear the k; in knee, you hear the n first.|knee / keep'),
  26: clue('Look for the exact team|Which word writes the ending m sound with mb?|ham · lamb|la[mb]|Say both words, then inspect the letters. On this hunt the written team matters, even if part of it is silent.|ham / lamb'),
  27: clue('Listen for air, not every ear spelling|Which ear sounds like air?|hear · bear|b[ear]|The same letters can have different sounds. Check each word out loud.|hear / bear'),
  28: clue('Listen to the whole vowel-plus-r team|Which sounds like fur, not fork?|turn · torn|t[ur]n|The r stays. The vowel sound before it changes. Listen for both target sounds in the story.|turn / torn'),
  29: clue('Test whether both pieces are words|Which has two smaller words with meanings of their own?|rabbit · rainbow|[rain][bow]|Rain and bow can stand alone. Not every long word is a compound.|rabbit / rainbow'),
  30: clue('Look for two complete words hiding together|Which word is made of two meaningful parts?|footstep · kitten|[foot][step]|Both foot and step have their own meaning. Listen for that sort of join in the description.|footstep / kitten'),
};

export function methodsFor(lesson: number, pageIndex: number): readonly Method[] {
  const base = METHODS[lesson]?.[pageIndex] ?? [];
  const hunt = HUNTS[lesson];
  if (pageIndex !== 1 || !hunt) return base;
  if (lesson === 14) return [base[0], hunt];
  return [base[0], hunt, ...base.slice(1)];
}
