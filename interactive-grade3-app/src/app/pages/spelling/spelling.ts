import { Component, DestroyRef } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SPELLING_LESSONS } from './spelling-data';
import { PUBLISHER_DICTIONARY } from './spelling-publisher-dictionary';
import { PUBLISHER_LESSONS } from './spelling-publisher-lessons';
import { SPELLING_SOLUTIONS } from './spelling-solutions';
import { GrammarFoundations } from './grammar-foundations/grammar-foundations';

type View = 'study' | 'workbook' | 'answers';

@Component({
  selector: 'app-spelling-page',
  imports: [RouterLink, GrammarFoundations],
  templateUrl: './spelling.html',
  styleUrls: ['../portal-home/portal-home.css', './spelling.css']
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
  readonly foundationsPage: boolean;
  readonly lessonGuides = [
  "Hear the vowel in words like bath and lots. Learn to tell short a from short o.",
  "Listen for short e, i and u, then match each sound to its vowel letter.",
  "Compare long a and long o. Notice how different letter patterns can spell those sounds.",
  "Hear long e and long i and look for the letters that make each sound.",
  "Listen for the vowel sound in the word list, then group words by how it is spelled.",
  "Look at the end of each word. Spot the two matching consonants.",
  "Listen to the last syllable and compare how the same ending sound is spelled.",
  "Find the double consonants in the middle of words, not only at the end.",
  "Spot the base word before studying how its spelling changes with -ed or -ing.",
  "Compare ways to spell the sound you hear in boil and boy.",
  "Listen for the sound in out and cow; look for the letters that make it.",
  "Group the words by the letters they use for the target vowel sound.",
  "Use the meaning of the sentence to choose between words that sound alike.",
  "See which letters disappear when two words join, and where the apostrophe goes.",
  "Circle the part of each spelling that is easy to miss, then spell the word from memory.",
  "Hear all three letters at the start of words like split, spring and string.",
  "Listen for the s sound, then compare the letters that can represent it.",
  "Listen for the j sound and compare how it is written in the word list.",
  "Start with one thing, then see what changes in the spelling when there is more than one.",
  "Put weekdays in order and practice spelling words you use to tell when things happen.",
  "Write the months in order and remember that their names begin with capital letters.",
  "Practice the spelling and capital letters in holiday names.",
  "Say each word slowly so you hear both consonants in ld and ft.",
  "Compare the opening sounds in words with kw and skw sounds.",
  "Look for a k or w that is written but not spoken.",
  "Study the letter groups lf, mb and tch and notice what you do and don’t hear.",
  "Listen for the air sound and compare its spellings.",
  "Separate the or and ur sounds before learning the spelling patterns.",
  "Split a compound word into two smaller words and think about how they make a new meaning.",
  "Use the two smaller words to help remember the spelling of a longer compound word."
];
  readonly lessonBands = [
    { start: 1, end: 5, title: 'Short and long vowel sounds', art: 'a · o', tone: 'berry' },
    { start: 6, end: 9, title: 'Double letters and word endings', art: 'll · ed', tone: 'ocean' },
    { start: 10, end: 12, title: 'More vowel sounds', art: 'oi · ou', tone: 'leaf' },
    { start: 13, end: 15, title: 'Sound-alikes and tricky words', art: 'to · two', tone: 'grape' },
    { start: 16, end: 19, title: 'Blends, letter sounds, and plurals', art: 'str · ies', tone: 'ocean' },
    { start: 20, end: 22, title: 'Days, months, and holidays', art: 'Mon · Jan', tone: 'berry' },
    { start: 23, end: 26, title: 'Letter teams and silent letters', art: 'kn · wr', tone: 'grape' },
    { start: 27, end: 30, title: 'Vowels with r and compound words', art: 'air · or', tone: 'leaf' }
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
    this.foundationsPage = route.snapshot.data['foundations'] === true;
    route.paramMap.pipe(takeUntilDestroyed(destroyRef)).subscribe(params => {
      const raw = params.get('lessonNumber');
      this.lesson = raw && /^\d+$/.test(raw) ? this.lessons.find(item => item.number === Number(raw)) : undefined;
      this.invalidLesson = raw !== null && !this.lesson;
      const requestedView = route.snapshot.queryParamMap.get('view');
      this.view = requestedView === 'answers' || requestedView === 'workbook' ? requestedView : 'study';
      this.sourceIndex = this.view === 'workbook' ? 1 : 0;
      this.solutionSectionIndex = 0;
      this.pageZoomed = false;
      this.maximized = false;
      title.setTitle(this.lesson ? `Spelling Lesson ${this.lesson.number} | Grade 3` : this.foundationsPage ? 'Grammar Foundations | Grade 3' : 'Spelling | Grade 3');
    });
  }

  get searching() { return !!this.query.trim(); }
  get filteredLessons() {
    const query = this.query.trim().toLowerCase().replace(/^lesson\s+(?=\d+$)/, '');
    return this.lessons.filter(lesson => !query ? true :
      /^\d+$/.test(query) ? lesson.number === Number(query) :
      query.split(/\s+/).every(term => [lesson.title, this.lessonGuides[lesson.number - 1], ...lesson.words]
        .join(' ').toLowerCase().includes(term)));
  }
  get catalogGroups() {
    const filtered = this.filteredLessons;
    return this.lessonBands.map(band => ({
      ...band,
      items: filtered.filter(item => item.number >= band.start && item.number <= band.end)
    })).filter(band => band.items.length);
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
