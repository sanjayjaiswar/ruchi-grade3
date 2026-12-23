import { afterRenderEffect, Component, computed, contentChild, ElementRef, inject, input, signal, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { SocialStudiesImage } from './social-studies-image';
import type { TeachingImage } from './social-studies.lessons';
import { SocialStudiesVisual } from './social-studies-visual';
import { SOCIAL_LESSON_MEDIA } from './social-studies-visuals';
import { keepActiveInRail } from './social-studies-rail';
import { SOCIAL_STUDIES_STORIES } from './social-studies.stories';
import { SOCIAL_STUDIES_READINESS } from './social-studies.readiness';

type LessonView = 'teaching' | 'practice' | 'reading' | 'teacher';

interface TeachingVisit {
  revealed: string[];
  responses: Record<string, string>;
  answers: Record<string, number>;
  checked: string[];
  visualChoice: string | null;
  timeline: string[];
  timelineChecked: boolean;
  reviewed: boolean;
}
const newVisit = (): TeachingVisit => ({ revealed: [], responses: {}, answers: {}, checked: [], visualChoice: null, timeline: [], timelineChecked: false, reviewed: false });

@Component({
  selector: 'app-social-studies-teaching',
  imports: [NgTemplateOutlet, SocialStudiesVisual, SocialStudiesImage],
  templateUrl: './social-studies-teaching.html',
  styleUrl: './social-studies-teaching.css'
})
export class SocialStudiesTeaching {
  readonly standard = input.required<string>();
  readonly question = input.required<string>();
  readonly lessonTitle = input.required<string>();
  readonly standardUrl = input.required<string>();
  readonly sourcePicture = input<TeachingImage>();
  readonly compactActivities = signal(typeof matchMedia !== 'undefined' && matchMedia('(max-width: 670px)').matches);
  readonly viewTabs = [
    { id:'teaching', title:'Visual Teaching', note:'See how it works' },
    { id:'practice', title:'Try It', note:'Practice and explain' },
    { id:'reading', title:'Read & Sources', note:'Read the evidence' },
    { id:'teacher', title:'Teacher Guide', note:'Notes and answers' },
  ] as const;
  readonly media = computed(() => SOCIAL_LESSON_MEDIA[this.standard()] ?? []);
  readonly reading = contentChild<TemplateRef<unknown>>('reading');
  readonly extraPractice = contentChild<TemplateRef<unknown>>('extraPractice');
  readonly extraGuide = contentChild<TemplateRef<unknown>>('extraGuide');
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  constructor() {
    afterRenderEffect(() => {
      this.activeStep();
      this.view();
      keepActiveInRail(this.element.nativeElement, '.workspace-tabs');
      keepActiveInRail(this.element.nativeElement, '.step-nav');
    });
  }
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly query = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  readonly activeStep = computed(() => {
    const index = this.steps.findIndex(item => item.title.toLowerCase() === this.query().get('step'));
    const practice = this.query().get('view') === 'practice';
    return index >= 0 ? index : practice ? 4 : 1;
  });
  readonly view = computed<LessonView>(() => {
    const raw = this.query().get('view');
    if (raw === 'reading' || raw === 'teacher') return raw;
    return this.activeStep() >= 4 ? 'practice' : 'teaching';
  });
  readonly visibleSteps = computed(() => this.steps
    .map((step, index) => ({...step, index}))
    .filter(step => this.view() === 'practice' ? step.index >= 4 : step.index < 4));
  readonly story = computed(() => SOCIAL_STUDIES_STORIES[this.standard()]);
  readonly plan = computed(() => SOCIAL_STUDIES_READINESS[this.standard()]);
  readonly standardSource = computed(() => 'https://www.cde.ca.gov/be/st/SS/documents/histsocscistnd.pdf#page=' + (this.standard().startsWith('3.5') ? '18' : this.standard().startsWith('3.3') || this.standard().startsWith('3.4') ? '17' : '16'));
  private readonly visits = signal<Record<string, TeachingVisit>>({});
  readonly visit = computed(() => this.visits()[this.standard()] ?? newVisit());
  readonly steps = [
    { title: 'Warm-up', minutes: 5 }, { title: 'Explore', minutes: 5 },
    { title: 'Model', minutes: 4 }, { title: 'Guided', minutes: 4 },
    { title: 'Practice', minutes: 5 }, { title: 'Check', minutes: 4 },
    { title: 'Explain', minutes: 3 }
  ];
  readonly levels = ['support', 'core', 'challenge'] as const;
  readonly selectedVisual = computed(() => this.plan()?.visual.nodes.find(node => node.id === this.visit().visualChoice));
  readonly timelineCorrect = computed(() => {
    const order = this.plan()?.visual.correctOrder;
    return !!order && order.length === this.visit().timeline.length && order.every((id, index) => this.visit().timeline[index] === id);
  });
  readonly correctCount = computed(() => this.plan()?.checks.filter(check => this.visit().checked.includes(check.id) && this.visit().answers[check.id] === check.correctIndex).length ?? 0);
  private patch(change: Partial<TeachingVisit>): void {
    this.visits.update(all => ({ ...all, [this.standard()]: { ...(all[this.standard()] ?? newVisit()), ...change } }));
  }
  setView(view: LessonView): void {
    if (this.view() === view) return;
    const step = view === 'practice' ? 'practice' : view === 'teaching' ? 'explore' : null;
    void this.router.navigate([], { relativeTo: this.route, queryParams: { view, step }, queryParamsHandling:'merge' });
  }
  navigateView(event: KeyboardEvent, index: number): void {
    const last = this.viewTabs.length - 1;
    const next = event.key === 'ArrowRight' ? (index + 1) % this.viewTabs.length
      : event.key === 'ArrowLeft' ? (index + last) % this.viewTabs.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? last : -1;
    if (next < 0) return;
    event.preventDefault();
    const tab = this.viewTabs[next];
    this.setView(tab.id);
    this.element.nativeElement.querySelector<HTMLElement>('#social-view-' + tab.id)?.focus();
  }
  setStep(step: number): void {
    if (step < 0 || step >= this.steps.length) return;
    const view = step >= 4 ? 'practice' : 'teaching';
    void this.router.navigate([], { relativeTo: this.route, queryParams: { view, step: this.steps[step].title.toLowerCase() }, queryParamsHandling: 'merge' });
  }
  isRevealed(key: string): boolean { return this.visit().revealed.includes(key); }
  toggle(key: string): void {
    const revealed = this.visit().revealed;
    this.patch({ revealed: revealed.includes(key) ? revealed.filter(item => item !== key) : [...revealed, key] });
  }
  respond(key: string, event: Event): void {
    this.patch({ responses: { ...this.visit().responses, [key]: (event.target as HTMLTextAreaElement).value } });
  }
  choose(checkId: string, index: number): void {
    this.patch({ answers: { ...this.visit().answers, [checkId]: index }, checked: this.visit().checked.filter(id => id !== checkId) });
  }
  check(checkId: string): void {
    if (this.visit().answers[checkId] !== undefined && !this.visit().checked.includes(checkId)) this.patch({ checked: [...this.visit().checked, checkId] });
  }
  inspectNode(id: string): void {
    const visual = this.plan()?.visual;
    if (!visual?.nodes.some(node => node.id === id)) return;
    const additions: Partial<TeachingVisit> = { visualChoice: id };
    if (visual.correctOrder && !this.visit().timeline.includes(id)) {
      additions.timeline = [...this.visit().timeline, id];
      additions.timelineChecked = false;
    }
    this.patch(additions);
  }
  nodeLabel(id: string): string { return this.plan()?.visual.nodes.find(node => node.id === id)?.label ?? ''; }
  resetTimeline(): void { this.patch({ timeline: [], timelineChecked: false, visualChoice: null }); }
  checkTimeline(): void { if (this.visit().timeline.length === this.plan()?.visual.nodes.length) this.patch({ timelineChecked: true }); }
  review(): void { this.patch({ reviewed: !this.visit().reviewed }); }
}
