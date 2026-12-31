export const teaching = {
  "motion": {
    "what": "Motion means movement. Blue blocks change a sprite’s position or the direction it faces.",
    "why": "Use Motion to walk a character across the stage, turn it toward something, or steer it through a maze.",
    "block": "move 10 steps",
    "example": "Ten steps means ten stage units in the direction the sprite faces. Zero means no movement. A negative number moves backward.",
    "narration": "Motion means movement. The blue Motion blocks change a sprite's position, or the direction it faces. A sprite is your character, and the stage is the little world where it lives. Use Motion to walk your character across the stage, turn it toward a friend, or steer it through a maze. Let's look at one real block: move ten steps. Ten is how far the character moves, measured in stage units. Zero means stay exactly where you are. A negative number moves backward. Turn fifteen degrees changes the direction instead of the position. Try the two experiments below, and change just one number at a time."
  },
  "looks": {
    "what": "Looks changes what you can see: words, costumes, size, and other visual effects. Purple blocks control appearances.",
    "why": "Use Looks when a character speaks in a story, changes pose to appear to walk, or grows and shrinks.",
    "block": "say Hello! for 2 seconds",
    "example": "Hello! appears in a speech bubble for two seconds. It makes no sound. Next costume changes the sprite’s picture.",
    "narration": "Looks means what you can see. The purple Looks blocks change a sprite's appearance, show words in a speech bubble, or switch costumes. A costume is one picture of your sprite, like another pose. Use Looks when the character tells a story, changes pose to appear to walk, or grows and shrinks. Here is a real block: say Hello for two seconds. Hello appears in a speech bubble, and the two tells how long you see it. It doesn't play a sound. Next costume changes the cat's picture, not which sprite it is or what its code does. Try changing the words, then switch costumes."
  },
  "sound": {
    "what": "Sound means what you hear. Pink blocks play or change the sounds belonging to a sprite.",
    "why": "Add a meow, clap, or sound effect when an action happens. Sound can tell players something happened even if they aren't looking.",
    "block": "play sound Meow until done",
    "example": "Plays the cat’s chosen sound and waits for it to finish. Volume 0 is silent; 100 is full volume. Setting volume alone plays nothing.",
    "narration": "Sound is what you hear. The pink Sound blocks play and change the sounds belonging to a sprite. In the Sounds tab at the top of Scratch, you can choose or record the sound. Then a Sound block tells Scratch when to play it. Use sound for the cat's meow, for a celebration, or to let a player know something happened. Play sound Meow until done is a real block. It plays Meow and waits until the sound finishes before the next block runs. Volume is how loud it is: zero means silent, one hundred means full volume. Setting volume doesn't make a sound by itself. Try the meow, then change its volume."
  },
  "events": {
    "what": "Events are start signals. Yellow hat blocks tell Scratch when to begin running the blocks that are attached below.",
    "why": "Start a story with the green flag, react when a player clicks a character, or respond to a key press.",
    "block": "when green flag clicked",
    "example": "Clicking the green flag starts this script. Put a say or move block underneath it to make something happen.",
    "narration": "Events are start signals. The yellow Events blocks tell Scratch when to start running a script. A script is a group of blocks attached together. Think of an event like the starting whistle in a race. Nothing runs until the start signal happens. Use events to start a story with the green flag or make a character react when a player clicks it. Here is a real block: when green flag clicked. The curved hat shape goes at the top of a script. Put a purple say block underneath to make the cat say Hello when the flag is clicked. The event starts the script; the other block does the action. Try the flag and the sprite-click examples below."
  },
  "control": {
    "what": "Control decides how instructions run: repeat, wait, and make choices. Amber C-shaped blocks hold instructions inside them.",
    "why": "Use Control to repeat a dance without copying blocks, pause during a story, or run an instruction only when something is true.",
    "block": "repeat 3",
    "example": "Put move 30 steps inside repeat 3. Scratch moves 30 steps three times (90 steps total). Wait delays the next instruction.",
    "narration": "Control helps decide how your instructions run. The amber Control blocks can repeat a group of instructions, wait before the next instruction, or make a choice. You don't want to copy the same dance step ten times, do you? Put it inside a repeat block instead. The C shape holds the instructions. Repeat three, with move thirty steps inside, means Scratch moves thirty steps, then thirty more, then thirty more. That's ninety steps altogether. Wait one second pauses this script for one second, then the next instruction runs. It does not stop the whole project. Try changing the repeat number and the waiting time."
  },
  "sensing": {
    "what": "Sensing means noticing what is happening. Light-blue blocks can detect touch, a key press, or other information.",
    "why": "Use Sensing to let a sprite notice a maze wall, the pointer, another sprite, or a key the player presses.",
    "block": "touching mouse-pointer?",
    "example": "Reports true when the pointer touches the sprite, and false when it does not. A sensing block answers a question; it does not move the sprite by itself.",
    "narration": "Sensing means noticing what's happening around you. The light-blue Sensing blocks help a character notice its world. A sprite can tell whether it touches another character, whether the mouse pointer touches it, or whether a key is being held. Imagine navigating a maze. Your character needs a way to notice a wall before you tell it what to do. The real block touching mouse pointer asks a question. When the pointer touches the cat, the answer is true. When it leaves the cat, the answer is false. This pointed shape reports yes or no; it doesn't move the cat by itself. Try touching the cat and holding the Space key."
  },
  "operators": {
    "what": "Operators calculate, compare, or join values. Green oval blocks report a number or text; pointed blocks report true or false.",
    "why": "Use Operators to work out a score, compare two numbers, choose a random result, or combine words.",
    "block": "3 + 4",
    "example": "The green oval reports 7. Put it inside the input of a purple say block and the sprite displays 7.",
    "narration": "Operators are little helpers that work things out for you. Green blocks can add numbers, compare values, join words, and even pick a random number. Use them to work out the score in a game or choose a different result each time a character moves. Here is a real oval block: three plus four. It reports seven. The oval fits into the input of another block. Put three plus four inside a purple say block, and the cat displays seven. A pointed comparison reports true or false instead. Pick random one to six chooses a number including either endpoint, like rolling a die. Change the numbers and watch the result."
  },
  "variables": {
    "what": "Variables are named memory boxes. Orange blocks set or change a value and let other blocks read the saved value.",
    "why": "Keep track of a game score, remaining lives, a timer, or any number or word that changes during a project.",
    "block": "set score to 0",
    "example": "Set replaces the old score with zero. Change score by 1 adds one to the score already stored. The score monitor shows its current value.",
    "narration": "A variable is like a little memory box with a name on it. The orange Variables blocks save information, so that Scratch can remember something while your program runs. Make a box called score, and Scratch can remember how many points you earned in a game. Set score to zero is a real block. It replaces the old number with zero when the game begins. Change score by one adds one to whatever is already in the box. If score was two, it becomes three. The little score oval lets another block read the saved value, and the monitor on the stage shows it. Try setting the score, then changing it a few times."
  },
  "my": {
    "what": "My Blocks creates your own named instructions. Rose blocks let you give a group of instructions a short, reusable name.",
    "why": "Use a custom block for a dance, drawing, or action that you want to repeat in several places without copying all the steps.",
    "block": "define little dance",
    "example": "Define the dance once with move and turn blocks. Calling little dance runs those instructions. Call it twice and both calls use the same definition.",
    "narration": "My Blocks lets you make a block of your own. These rose-colored blocks are for reusable instructions. Think of a recipe that tells you exactly how to make a dance: move forward, then turn. Instead of copying those instructions all over your project, click Make a Block in Scratch and give your recipe a name, like little dance. Define little dance tells Scratch what that name means. Defining it is not the same as running it. Put the move and turn instructions underneath the definition. Now call the little dance block to perform the recipe. Call it twice, and both calls use the same definition. Change one step in the recipe, and both calls change. Try it below."
  }
};
