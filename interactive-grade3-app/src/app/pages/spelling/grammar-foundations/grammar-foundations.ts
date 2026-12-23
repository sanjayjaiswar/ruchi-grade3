import { Component, DestroyRef, inject, signal } from '@angular/core';

type WordJob = 'noun' | 'verb' | 'adjective';

@Component({
  selector: 'app-grammar-foundations',
  templateUrl: './grammar-foundations.html',
  styleUrl: './grammar-foundations.css',
})
export class GrammarFoundations {
  readonly jobs = [
    { id: 'noun', title: 'Noun', clue: 'Who or what?', explanation: 'A noun names a person, place, thing, or idea.', examples: 'teacher · park · duck · kindness' },
    { id: 'verb', title: 'Verb', clue: 'What happens or what is true?', explanation: 'A verb tells what someone does or shows a state of being.', examples: 'runs · swims · is · are' },
    { id: 'adjective', title: 'Adjective', clue: 'What kind?', explanation: 'An adjective describes a noun. It can tell its color, size, or another detail.', examples: 'yellow duck · tiny shell · smooth stone' },
  ] as const;
  readonly colors = [
    { word: 'yellow', fill: '#ffd055' },
    { word: 'white', fill: '#fffdf5' },
    { word: 'brown', fill: '#c68f65' },
  ] as const;
  readonly actions = ['swims', 'splashes'] as const;
  readonly questions: readonly { before: string; word: string; after: string; answer: WordJob; because: string }[] = [
    { before: 'The ', word: 'frog', after: ' hops.', answer: 'noun', because: 'Frog names the animal. It tells us who hops.' },
    { before: 'The ', word: 'tiny', after: ' frog hops.', answer: 'adjective', because: 'Tiny tells us the size of the frog. It describes the noun.' },
    { before: 'The tiny frog ', word: 'hops', after: '.', answer: 'verb', because: 'Hops tells us what the frog does.' },
    { before: 'The pond ', word: 'is', after: ' quiet.', answer: 'verb', because: 'Is shows a state of being. It connects pond to quiet without showing an action.' },
    { before: 'We ', word: 'paint', after: ' the fence.', answer: 'verb', because: 'Here, paint tells what we do. In “The paint is wet,” paint names a thing, so it is a noun.' },
  ];
  job: WordJob = 'noun';
  color: (typeof this.colors)[number] = this.colors[0];
  action: (typeof this.actions)[number] = 'swims';
  readonly sequence = [
    { job: 'noun', label: 'Name it', line: 'First, the noun duck names the animal in the pond.' },
    { job: 'adjective', label: 'Describe it', line: 'Add yellow. The adjective changes the duck’s color, not what animal it is.' },
    { job: 'verb', label: 'Show the action', line: 'Add splashes. The verb makes the duck move and shows what happens to the water.' },
  ] as const;
  readonly sceneStep = signal<number | null>(null);
  readonly playing = signal(false);
  readonly sceneText = signal('');
  private timer: ReturnType<typeof setTimeout> | undefined;
  constructor() { inject(DestroyRef).onDestroy(() => this.pauseScene()); }
  pauseScene() {
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = undefined;
    this.playing.set(false);
  }
  private setSceneStep(step: number) {
    const entry = this.sequence[step];
    if (!entry) return;
    this.job = entry.job;
    this.color = step === 0 ? this.colors[1] : this.colors[0];
    this.action = step === 2 ? 'splashes' : 'swims';
    this.sceneStep.set(step);
    this.sceneText.set(entry.line);
  }
  jumpScene(step: number) {
    this.pauseScene();
    this.setSceneStep(step);
  }
  playScene() {
    this.pauseScene();
    this.playing.set(true);
    const run = (step: number) => {
      this.setSceneStep(step);
      if (step < this.sequence.length - 1) this.timer = setTimeout(() => run(step + 1), 2700);
      else this.timer = setTimeout(() => this.pauseScene(), 2700);
    };
    run(0);
  }
  manualScene() { this.pauseScene(); this.sceneStep.set(null); this.sceneText.set(''); }
  questionIndex = 0;
  guess: WordJob | null = null;
  finished = false;
  get question() { return this.questions[this.questionIndex]; }
  get selectedJob() { return this.jobs.find(item => item.id === this.job)!; }
  choose(answer: WordJob) { this.guess = answer; }
  next() {
    if (this.guess !== this.question.answer) return;
    if (this.questionIndex === this.questions.length - 1) this.finished = true;
    else { this.questionIndex++; this.guess = null; }
  }
  restart() { this.questionIndex = 0; this.guess = null; this.finished = false; }
}
