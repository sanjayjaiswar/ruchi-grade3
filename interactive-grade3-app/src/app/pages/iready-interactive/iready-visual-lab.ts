import { IReadyCourseVisual } from './iready-course-visual';
import { Component, Input, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { ProblemVisualSpec } from '../../data/lessons/lesson-runtime.types';
import { ProblemVisualWorkspaceComponent } from '../../shared/problem-visual-workspace/problem-visual-workspace';
import v1Sessions from './iready-interactive.volume1-sessions.json';
import { IREADY_V2_TEACHING_TRACE } from './iready-volume2-teaching';
import { IReadyAreaMotion } from './iready-area-motion';
import { IReadyMotionPlayer } from './iready-motion-player';
import { IReadyLesson18Lab } from './iready-lesson18-lab';
import { VISUAL_LABS } from './iready-visual-lab.data';

@Component({
  selector:'app-iready-visual-lab',
  imports:[IReadyCourseVisual,FormsModule,ProblemVisualWorkspaceComponent,IReadyAreaMotion,IReadyMotionPlayer,IReadyLesson18Lab],
  templateUrl:'./iready-visual-lab.html',
  styleUrl:'./iready-area-lab.css',
})
export class IReadyVisualLab implements OnChanges {
  @Input({required:true}) lesson = 16;
  @Input({required:true}) session = 1;
  @Input({required:true}) heading = '';
  @Input({required:true}) page = 349;
  @Input() activity = '';
  @Input() sourceVisual?: ProblemVisualSpec;
  @Input() sessionVisual?: ProblemVisualSpec;
  step = 0;
  answer = '';
  feedback = '';
  correct = false;
  model?: ProblemVisualSpec;
  get lab() { return VISUAL_LABS[this.lesson]; }
  get activityCue() {
    const heading = this.heading.toLowerCase();
    if (/journal|explain|reflect/.test(heading)) return 'Explain how the picture proves your answer. Name the part of the model that shows each number.';
    if (/practice|problems/.test(heading)) return 'Try the question without the model first. Then use the picture to check your reasoning.';
    if (/apply/.test(heading)) return 'Find the new quantities in the story. Decide which parts of the model stay the same and what needs to change.';
    if (/connect/.test(heading)) return 'Point to the part of the drawing that matches each part of your equation.';
    if (/prepare/.test(heading)) return 'Say what one unit means before you draw or calculate.';
    return 'Predict an answer before revealing the model. Explain what you noticed.';
  }
  get reviewedSessionCue() { return this.lesson < 20 ? v1Sessions.sessions.find(s => s.lesson === this.lesson && s.session === this.session)?.activity.instruction : undefined; }
  get trace() { return IREADY_V2_TEACHING_TRACE[`${this.lesson}-${this.session}`]; }
  get exercise() { return this.lab.practice(3 + (this.page + this.session) % 5); }
  ngOnChanges() {
    this.step = 0;
    this.answer = this.feedback = '';
    this.correct = false;
    this.model = this.lab ? {title:this.lab.title,sections:this.lab.visuals} : undefined;
  }
  check() {
    const value = this.answer.toLowerCase().replace(/\s/g,'').replace(/^0+(?=\d)/,'');
    this.correct = value === this.exercise.answer;
    this.feedback = this.correct ? 'Correct! ' + this.exercise.why : !value ? 'Enter your answer first.' : 'Not yet. ' + this.exercise.hint;
  }
}
