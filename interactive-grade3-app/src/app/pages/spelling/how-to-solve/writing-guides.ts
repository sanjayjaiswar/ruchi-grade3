/** Original planning examples for the actual open writing prompts, keyed by printed page. */
export type Organizer = 'details' | 'order' | 'format';
export interface WritingGuide {
  title: string;
  organizer: Organizer;
  purpose: string;
  ideas: { role: string; idea: string; words: string[] }[];
  edit: { before: string; after: string; why: string };
  tryIt: string;
}
function guide(title: string, organizer: Organizer, purpose: string, rows: string[], edit: [string,string,string], tryIt: string): WritingGuide {
  return { title, organizer, purpose, tryIt, ideas: rows.map(row => {
    const [role, idea, words] = row.split('|');
    return {role, idea, words: words ? words.split(',') : []};
  }), edit:{before:edit[0],after:edit[1],why:edit[2]} };
}

export const WRITING_GUIDES: Readonly<Record<number, WritingGuide>> = {
  9: guide('Take notes about a discovery','details','Record what you saw while it is fresh. Short notes are enough.',[
    'Name the find|leaf by the path|damp','Look closely|dots across one side|odd,pattern','Record another clue|empty container nearby|bottle'
  ],['I found a leaf.','A damp leaf with an odd pattern of spots.','The second note records what you could actually see and feel. It still sounds like a note.'],'Pick something you really found. Record where it was and two details you noticed.'),
  13: guide('Report a sports event','format','A newspaper reader needs to know what happened before reading the smaller details.',[
    'Headline|summer race ends close|summer','News lead|children race in the park|ready','Key moment|families by the fence hear a buzz at the finish|fence,buzz,finish'
  ],['It was a great race.','Two runners reached the finish together.','The second lead reports a moment a reader can picture instead of giving your opinion.'],'Choose a sporting event. Put its result high in the story, then add a detail that shows how it happened.'),
  17: guide('Turn a goal into a plan','order','A goal says what you want. A plan says what you will actually do.',[
    'Goal|learn to juggle|goal','Plan|choose short afternoon practice|chose,most','Help or progress|ask someone to watch your throws|coach'
  ],['I will get better.','I will practice three throws after school.','A small, specific action is something you can really do and check.'],'Name your own goal, one practice action, and how you will know it is helping.'),
  21: guide('Design a fundraising poster','format','A person walking past should see what to do and why it helps.',[
    'Big headline|class car wash','Place and time|Saturday by the school|street','What visitors get|quick wash and clean wheels|easy,wheel,wipe,smile'
  ],['Come help us.','Car wash Saturday. Help pay for our class trip!','It names the event, tells when, and connects it to the cause. Add the place so people can come.'],'Choose one fundraiser. Fit a headline, place or time, and the field-trip reason on the poster.'),
  25: guide('Summarize a movie','order','Keep the main character, problem, and ending. Leave out scenes that do not change the ending.',[
    'Begin with the problem|Nemo is taken|lose','Follow a turning point|his dad follows a clue|move,clue','Give the ending|the family reunites|mood'
  ],['First they swim. Then they swim more.','A mask gives Nemo’s dad a clue about where to look.','The mask matters because it changes the search. Pick important events, not every action.'],'Use a movie you know. Name it, tell the main problem, and say how it ends.'),
  31: guide('Describe a summer activity','details','Show what you like doing, not just that summer is fun.',[
    'Name one activity|outdoor cookout|grill','Show an action|plate of corn and fruit|fill','Add a sense detail|food sizzling over the heat|smell,stuff'
  ],['A cookout is nice.','I smell corn cooking on the grill.','A smell lets the reader experience one part of the activity.'],'Choose an activity you like. Add an action and something you see, hear, smell, or feel.'),
  35: guide('Zoom in on a place in nature','details','Choose one place and look for small things that make it recognizable.',[
    'Where|pond under a maple|maple','Living detail|turtle on a rock|turtle','One change|a pebble makes rings in the water|pebble,ripple'
  ],['The pond was pretty.','A ripple widened around the pebble.','The movement gives the reader one small moment to picture.'],'Name a real nature spot. Show one still detail and one thing moving or changing.'),
  39: guide('Give a friendly letter three parts','format','Use a greeting, a message worth sending, and a closing.',[
    'Greeting|say your friend’s name','Message|thank them and share soccer news|letter,better,soccer','Question and closing|invite them to play|dinner,rabbit'
  ],['Soccer. Dinner. Rabbit.','Could you play soccer after dinner?','A friendly question connects words and gives your friend a reason to answer.'],'Pick a friend and a reason to write. Start with a greeting and sign off after your message.'),
  43: guide('Plan a party invitation','format','A guest should know what the party is, when it happens, and where to go.',[
    'What|a clay art party|having','When and where|Saturday afternoon at home','Why come?|clay animals and snacks|creating,making,baked'
  ],['Come to my party someday.','Come to my clay party Saturday at two.','The invitation names the activity and gives a usable time. Add the place on its own line if needed.'],'Make up one party. Check whether a guest could use your invitation without asking when or where.'),
  49: guide('Report a game you watched','format','Lead with the outcome, then add an important moment you remember seeing.',[
    'Headline|close game decided by one|point','Result|winner and score if you know them','What you saw|crowd reacts to a play and a team decision|loyal,noise,choice'
  ],['Our team was really good.','The team won by one point after a late pass.','A result and an observed play tell the reader more than praise. Use your own event details.'],'Pick a game you saw. Include who won or what happened and one play you actually remember.'),
  53: guide('Make a picture with a nature poem','details','A poem can use short lines, sounds, and images. It does not have to rhyme.',[
    'Picture|gray cloud over a tower|cloud,tower','Sound or motion|rain taps, petals lift|shower,flower','Ending image|drops left when the rain stops'
  ],['It rained.','A shower taps the leaves.','A small action and sound make the moment vivid. Do not force a rhyme that changes what you mean.'],'Choose one nature moment. Try a short line about what you see and another about what you hear.'),
  57: guide('Describe one winter morning','details','Fit a time, a place, and a few real details into the short space.',[
    'When and where|yard at sunrise|dawn,lawn','What you see|ice on grass and animal tracks|frost,paw','What changes|follow the tracks until the snow melts|across,thaw'
  ],['The day was cold.','At dawn, frost covered the lawn.','The detail lets the reader see a sign of the cold, instead of being told only the temperature.'],'Pick one winter scene. Use one sight and one sound or feeling instead of listing everything.'),
  63: guide('Put campsite jobs in order','order','A list helps someone do the jobs. Put the tasks that other jobs depend on first.',[
    'Clear a spot|choose level ground, move sticks|right,wood','Set up the tent|spread the ground sheet and tie a knot|piece,knot','Check it|look for gaps and secure the lines|whole'
  ],['Tie the ropes. Find a flat spot.','Find a flat spot. Then set up the tent.','If you find the spot first, you know where to set up. Start each list item with an action.'],'List the jobs for setting up your own campsite. Read them in order and check that each job could happen next.'),
  67: guide('Send a picnic or party invitation','format','Tell your friend what to expect, then check every contraction.',[
    'Invite|greet a friend and name the picnic|you’re','Logistics|park, time, and food|I’ve','Make it friendly|a game, a reason to come, a sign-off|we’ve,you’ll,I’d'
  ],['Your invited to my picnic.','You’re invited to my picnic.','You’re means “you are.” Expand it aloud; the apostrophe replaces the missing letter.'],'Choose a friend and a place. Write at least four box contractions and expand each one to check it.'),
  71: guide('Help someone see a work of art','details','Describe an artwork you like and point to what catches your eye.',[
    'Identify the art|a painting of a garden|favorite,picture','Describe visual details|yellow sun and red roof|circle,triangle','Explain why you like it|a tiny bird you notice again|again'
  ],['It is a good picture.','A red triangle makes the roof stand out.','Naming the shape, color, and where it appears gives the reader something to look for.'],'Pick an artwork you know. Point out two details and finish with what makes it interesting to you.'),
  77: guide('Describe a visit in just three lines','details','Choose one place you visited and use only your strongest details.',[
    'Set the scene|park by a stream in spring|spring,stream','Add a sound|frogs near the bridge|splash','Add one sight|new leaves on the path|sprout'
  ],['I saw a lot of things.','I heard frogs splash under the bridge.','The splash puts the reader near the water. Continue your first sentence onto the next line if the idea is not finished.'],'Use the three lines for where you went, one thing you heard or saw, and one more detail.'),
  81: guide('Describe a meal using your senses','details','Choose a meal you like. Use details that let somebody imagine eating it.',[
    'Name the meal|a bowl of rice|rice','Show color, smell, or taste|warm red sauce and a pinch of spice|sauce,spice','Finish with a contrast|a chilled drink after a warm bite|juice'
  ],['The sauce is spicy. I have juice.','The sauce is spicy, so I sip cold juice.','So joins the details: the taste of the sauce explains why the cold drink feels good.'],'Pick your own meal. Choose four box words that fit, add two sensory details, and say what you like about it.'),
  85: guide('Describe a talent show act','order','Let the reader follow the performance from entrance to final bow.',[
    'Entrance|magic act, blue jacket|magic,stage,jacket','Build the act|tell a joke, show an empty box|joke','Reveal and finish|giant paper flower, then bow|giant'
  ],['I will do magic tricks.','I will lift the lid and pull out a giant paper flower.','The reader can picture the surprise. Put it after the part where you show the empty box.'],'Choose your own act. Tell what you would do first, what surprises the audience, and how you would finish.'),
  89: guide('List what you would do on a farm','format','Give each line one action. Match your spelling to one animal or more than one.',[
    'One animal|watch one pony eat|pony','More than one|help brush the ponies; play with puppies|ponies,puppies','Pick or carry something|taste one berry; gather others|berry,berries'
  ],['Brush the pony’s.','Brush the ponies.','When you mean several ponies, change y to ies. An apostrophe does not make a plural.'],'Write a list of farm jobs or activities. Start each item with an action and check each singular or plural.'),
  95: guide('Build a schedule for next week','format','Each entry needs a day, a useful time, and an activity.',[
    'Day|start at the beginning of the week|Monday,Tuesday','Time|say when on that day|morning,afternoon,evening','Action|what you plan to do'
  ],['Play a game.','Friday afternoon: Play a board game.','The day and time make it a schedule entry, not just a task. Capitalize day names.'],'Put your plans in week order, with one day, time, and activity on each line.'),
  99: guide('Describe a favorite season','order','Use one season and let the months organize what changes.',[
    'Name the season|autumn|autumn,season','Show an early detail|cool air and red leaves|September,October','Show a later detail|dry leaves then colder days|November,winter'
  ],['Autumn is nice.','By October, red leaves cover our path.','The month puts a vivid detail in time. Compare with an earlier or later detail.'],'Choose a season, name at least one relevant month, and show what changes as it goes on.'),
  103: guide('Write one paragraph about holidays','format','Use the four lines for meaningful activities, not a title or a list of names.',[
    'Name favorites|two holidays you know|Halloween,Thanksgiving','Say what you do|carve a pumpkin, bake pie','Add two other baking traditions|star and heart cookies|Christmas,Valentine’s Day'
  ],['Independence and Mothers.','On Mother’s Day, I make a card.','Write the whole holiday name. This sentence adds what you do, and it keeps the capitals and apostrophe.'],'Fit four complete holiday names and short details about what you do into one four-line paragraph.'),
  109: guide('Summarize a real book or movie','order','Choose a story you read or saw. Keep the events the author or filmmaker gave it.',[
    'Title and problem|Dorothy is carried away in The Wonderful Wizard of Oz|world','Turning point|the silver shoes help the plot|gift,after','Ending|she uses the shoes to get home|left'
  ],['It was a good book.','A cyclone carries Dorothy away from Kansas.','A specific event starts a summary. Save your opinion for a review.'],'Use a real story. Write the title, main problem, key event, and ending accurately in your own words.'),
  113: guide('Build a short story around a problem','order','One character, a problem, a choice, and an ending are enough for a short story.',[
    'Set the scene|queen in a quiet room|queen,quiet','Give the character trouble|squeak under a quilt|squeak,quilt','Show a choice and result|help a squirrel free its paw|squirrel,quick'
  ],['A queen saw a squirrel. The end.','A squeak under the quilt made the queen stop reading.','The sound starts a small mystery and gives the character a reason to act.'],'Invent a character and one problem. Let the ending show what changed because of the character’s action.'),
  117: guide('Write as a knight in a journal','order','Use “I,” tell what happened in one day, and finish with how you felt.',[
    'Start the day|ride out as a knight|knight','Tell one event|a knock at a cottage, turn of a knob|knock,knob','Reflect at the end|how you helped and what you wrote|knew,wrote'
  ],['The knight went outside.','At dawn, I rode out to see who needed help.','The first-person voice puts the knight inside the journal, rather than outside the story.'],'Imagine one day long ago. Include something the knight did and a feeling the knight might write about.'),
  121: guide('Explain how to make a snack','order','Give clear directions in an order someone could follow.',[
    'Gather what you need|bowl from the shelf, banana and yogurt|kitchen,shelf','Show the main action|peel half a banana and stir it in|half','Check the result|a snack you can make on your own|myself'
  ],['Get food and do it.','First, spoon the yogurt into a bowl.','It gives one action and tells someone exactly where the food goes. Show what happens next in the order they would do it.'],'Choose a snack you know how to make. List materials first and explain what happens until it is ready.'),
  127: guide('Write an ad with a reason to visit','format','An ad helps a reader decide to go. State the place or event and give a specific reason to come.',[
    'Headline|a day at the fair|fair','Reason to visit|share a pear snack in the fresh air|share,pear,air','Useful details|where and when; what to wear|wear'
  ],['The fair is fun!','Share a pear snack and see the animals at the fair.','A real attraction tells the reader what makes this event worth visiting.'],'Pick a place or event. Add a reason to go, plus the useful details a visitor would need.'),
  131: guide('Tell about a time you played a sport','order','Tell one experience you remember, rather than writing the rules of the sport.',[
    'Set up the memory|which sport and when|sport,before','Key moment|hurry back on the field, work toward a score|hurry,score','What changed|how you finished, or felt after the game|dirt'
  ],['Soccer has two teams.','I hurried back when their player ran toward our goal.','This tells what you did in one moment, not a fact anyone could look up.'],'Pick a time you played. Tell where you were, one important action, and how it ended.'),
  135: guide('Describe a natural habitat','details','Describe a place where living things can find what they need. Choose details that actually belong there.',[
    'Name the habitat|sandy shore beside the sea|barefoot,sandcastle','Look for signs of life|shells along the waterline|seashell','Show why the pools are there|tide falls, leaving water among rocks; a boat heads out|sailboat'
  ],['The beach had stuff on it.','Small seashells lay in a line where the water had been.','The specific detail tells the reader about the shore, not just about your visit.'],'Name a habitat and show details about the land, water, or life you notice there.'),
  139: guide('Give a tour of where you live','details','Organize details by place so a reader can follow your description.',[
    'Start outside|sidewalk and driveway|sidewalk,driveway','Move inside|what someone sees through the door|inside,hallway','Add something nearby|a crossing, street, or hillside|crosswalk,hillside'
  ],['There are a lot of things here.','From the sidewalk, I can see our driveway and the hillside.','A clear viewpoint connects the details. You do not need to give your address.'],'Choose three places you pass often. Describe them in an order a reader could follow, without sharing an address.'),
};
