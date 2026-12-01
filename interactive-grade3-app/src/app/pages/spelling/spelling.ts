import { Component, DestroyRef } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SPELLING_LESSONS } from './spelling-data';
import { PUBLISHER_DICTIONARY } from './spelling-publisher-dictionary';
import { PUBLISHER_LESSONS } from './spelling-publisher-lessons';
import { SPELLING_SOLUTIONS } from './spelling-solutions';

type View = 'study' | 'workbook' | 'answers';

@Component({
  selector: 'app-spelling-page',
  imports: [RouterLink],
  templateUrl: './spelling.html',
  styleUrl: './spelling.css'
})
export class SpellingPage {
  readonly lessons = SPELLING_LESSONS;
  // Printed pages and matching key sheets verified against the supplied workbook.
  readonly reviews = [
    { title: 'Lessons 1–5', pages: [26, 27], key: 158 },
    { title: 'Lessons 6–9', pages: [44, 45], key: 162 },
    { title: 'Lessons 10–12', pages: [58, 59], key: 166 },
    { title: 'Lessons 13–15', pages: [72, 73], key: 169 },
    { title: 'Lessons 16–19', pages: [90, 91], key: 174 },
    { title: 'Lessons 20–22', pages: [104, 105], key: 177 },
    { title: 'Lessons 23–26', pages: [122, 123], key: 182 },
    { title: 'Lessons 27–30', pages: [140, 141], key: 186 },
  ] as const;
  lesson: (typeof SPELLING_LESSONS)[number] | undefined;
  invalidLesson = false;
  query = '';
  view: View = 'study';
  sourceIndex = 0;
  solutionSectionIndex = 0;
  pageZoomed = false;
  maximized = false;

  constructor(route: ActivatedRoute, title: Title, destroyRef: DestroyRef) {
    route.paramMap.pipe(takeUntilDestroyed(destroyRef)).subscribe(params => {
      const raw = params.get('lessonNumber');
      this.lesson = raw && /^\d+$/.test(raw) ? this.lessons.find(item => item.number === Number(raw)) : undefined;
      this.invalidLesson = raw !== null && !this.lesson;
      this.view = 'study';
      this.sourceIndex = 0;
      this.solutionSectionIndex = 0;
      this.pageZoomed = false;
      this.maximized = false;
      title.setTitle(this.lesson ? `Spelling Lesson ${this.lesson.number} | Grade 3` : 'Spelling | Grade 3');
    });
  }

  get filteredLessons() {
    const query = this.query.trim().toLowerCase().replace(/^lesson\s+/, '');
    return this.lessons.filter(lesson => !query || (/^\d+$/.test(query)
      ? lesson.number === Number(query) : lesson.title.toLowerCase().includes(query)));
  }
  get publisherLesson() { return this.lesson ? PUBLISHER_LESSONS[this.lesson.number] : undefined; }
  get sourcePages(): readonly number[] {
    return this.lesson ? [0, 1, 2, 3].map(offset => this.lesson!.page + offset) : [];
  }
  get sourcePage() { return this.sourcePages[this.sourceIndex] ?? this.sourcePages[0]; }
  get solvedPage() { return this.lesson ? SPELLING_SOLUTIONS[this.lesson.number]?.[this.sourceIndex] : undefined; }
  definition(word: string) { return PUBLISHER_DICTIONARY[word.toLowerCase().replace(/’/g, "'")]; }
  pdfPage(page: number) { return `/assets/spelling/page-pdfs/page-${page}.pdf`; }
  answerPdf(page: number) { return `/assets/spelling/answers/page-${page}.pdf`; }
  answerImage(page: number) { return `/assets/spelling/answers/page-${page}.webp`; }
  sourceImage(page: number) { return `/assets/spelling/pages/page-${page}.webp`; }

  selectPage(index: number) {
    if (index < 0 || index >= this.sourcePages.length) return;
    this.sourceIndex = index;
    this.solutionSectionIndex = 0;
    this.pageZoomed = false;
  }
  selectView(view: View) {
    this.view = view;
    this.pageZoomed = false;
  }
  startWorkbook() {
    this.selectPage(1);
    this.selectView('workbook');
  }
}
