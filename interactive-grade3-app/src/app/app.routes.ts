import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { HomeworkHomePage } from './pages/homework-home/homework-home';
import { HomeworkPage } from './pages/homework/homework';
import { LessonPage } from './pages/lesson/lesson';
import { ModuleOverviewPage } from './pages/module-overview/module-overview';
import { PortalHomePage } from './pages/portal-home/portal-home';
import { CurrentMathHomePage } from './pages/current-math-home/current-math-home';
import { ReadingHomePage } from './pages/reading-home/reading-home';
import { SearchPage } from './pages/search/search';
import { SyllabusBooksPage } from './pages/syllabus-books/syllabus-books';
import { IReadyFoundationPage } from './pages/iready-interactive/iready-foundation-page';
import { IReadyDirectory } from './pages/iready-interactive/iready-directory';
import { IReadyInteractivePage } from './pages/iready-interactive/iready-interactive';
import { IReadyVolume2Page } from './pages/iready-interactive/iready-volume2-page';

const grade3Routes: Routes = [
  { path: '', component: HomePage },
  { path: 'search', component: SearchPage },
  { path: 'modules/:moduleId/lessons/:lessonNumber/problem-set/:problemSetMode', component: LessonPage },
  { path: 'modules/:moduleId/lessons/:lessonNumber/:problemSection', component: LessonPage },
  { path: 'modules/:moduleId/lessons/:lessonNumber', component: LessonPage },
  { path: 'modules/:moduleId', component: ModuleOverviewPage }
];

export const routes: Routes = [
  { path: '', redirectTo: 'ruchika/grade3', pathMatch: 'full' },
  { path: 'ruchika/grade3', component: PortalHomePage },
  { path: 'ruchika/grade3/weekly-practice', redirectTo: 'ruchika/grade3', pathMatch: 'full' },
  { path: 'ruchika/grade3/weekly/2026-12-07', redirectTo: 'ruchika/grade3', pathMatch: 'full' },
  { path: 'ruchika/grade3/scratch', title: 'Scratch Coding Lab', loadComponent: () => import('./pages/scratch/scratch').then(m => m.ScratchPage) },
  { path: 'ruchika/grade3/spelling/foundations', title: 'Grammar Foundations · Grade 3', data: { foundations: true }, loadComponent: () => import('./pages/spelling/spelling').then(m => m.SpellingPage) },
  { path: 'ruchika/grade3/spelling/lessons/:lessonNumber', title: 'Spelling lesson · Grade 3', loadComponent: () => import('./pages/spelling/spelling').then(m => m.SpellingPage) },
  { path: 'ruchika/grade3/spelling', title: 'Spelling · Grade 3', loadComponent: () => import('./pages/spelling/spelling').then(m => m.SpellingPage) },
  { path: 'ruchika/grade3/social-studies', title: 'Social Studies · Grade 3', loadComponent: () => import('./pages/social-studies/social-studies').then(m => m.SocialStudiesPage) },
  { path: 'ruchika/grade3/social-studies/chapters/:chapterId', title: 'Social Studies chapter · Grade 3', loadComponent: () => import('./pages/social-studies/social-studies').then(m => m.SocialStudiesPage) },
  { path: 'ruchika/grade3/syllabus-books', component: SyllabusBooksPage },
  { path: 'ruchika/grade3/syllabus-books/books', component: SyllabusBooksPage },
  { path: 'ruchika/grade3/syllabus-books/curriculum', component: SyllabusBooksPage },
  { path: 'ruchika/grade3/syllabus-books/classroom-library', component: SyllabusBooksPage },
  { path: 'ruchika/grade3/syllabus-books/access', component: SyllabusBooksPage },
  { path: 'ruchika/grade3/syllabus-books/sources', component: SyllabusBooksPage },
  { path: 'ruchika/grade3/homework', component: HomeworkHomePage },
  { path: 'ruchika/grade3/homework/2026-08-17', component: HomeworkPage },
  { path: 'ruchika/grade3/homework/2026-09-16', loadComponent: () => import('./pages/homework/spelling-lesson5').then(m => m.SpellingLesson5Page) },
  { path: 'ruchika/grade3/iready', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready/curriculum', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready/syllabus', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready/syllabus/:domainId', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready/assessment', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready/access', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready/sources', component: CurrentMathHomePage },
  { path: 'ruchika/grade3/iready-interactive', component: IReadyDirectory, data: { volume: 0 }, title: 'Grade 3 i-Ready Math' },
  { path: 'ruchika/grade3/iready-interactive/volumes/1', component: IReadyDirectory, data: { volume: 1 }, title: 'Volume 1 | Grade 3 i-Ready Math' },
  { path: 'ruchika/grade3/iready-interactive/foundations', component: IReadyFoundationPage },
  { path: 'ruchika/grade3/iready-interactive/foundations/:conceptId', component: IReadyFoundationPage },
  { path: 'ruchika/grade3/iready-interactive/units/:unitNumber', component: IReadyInteractivePage },
  { path: 'ruchika/grade3/iready-interactive/resources/:resourceKey', component: IReadyInteractivePage },
  { path: 'ruchika/grade3/iready-interactive/lessons/:lessonNumber', component: IReadyInteractivePage },
  { path: 'ruchika/grade3/iready-interactive/volumes/2', component: IReadyDirectory, data: { volume: 2 }, title: 'Volume 2 | Grade 3 i-Ready Math' },
  { path: 'ruchika/grade3/iready-interactive/volumes/2/units/:unitNumber', component: IReadyVolume2Page },
  { path: 'ruchika/grade3/iready-interactive/volumes/2/lessons/:lessonNumber', component: IReadyVolume2Page },
  { path: 'ruchika/grade3/iready-interactive/volumes/2/library/:groupKey', component: IReadyVolume2Page },
  { path: 'ruchika/grade3/classroom-math', redirectTo: 'ruchika/grade3/iready', pathMatch: 'full' },
  { path: 'ruchika/grade3/reading', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/sources', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/standards', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/assessments', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/levels', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/units/:unitId/practice/:questionNumber', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/units/:unitId/lessons/:lessonNumber', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/units/:unitId', component: ReadingHomePage },
  { path: 'ruchika/grade3/reading/learn', redirectTo: 'ruchika/grade3/reading', pathMatch: 'full' },
  { path: 'ruchika/grade3/reading/library', redirectTo: 'ruchika/grade3/reading', pathMatch: 'full' },
  { path: 'ruchika/grade3/math', children: grade3Routes },
  {
    path: 'ruchika-grade3/modules/:moduleId/lessons/:lessonNumber/problem-set/:problemSetMode',
    redirectTo: 'ruchika/grade3/math/modules/:moduleId/lessons/:lessonNumber/problem-set/:problemSetMode'
  },
  {
    path: 'ruchika-grade3/modules/:moduleId/lessons/:lessonNumber/:problemSection',
    redirectTo: 'ruchika/grade3/math/modules/:moduleId/lessons/:lessonNumber/:problemSection'
  },
  {
    path: 'ruchika-grade3/modules/:moduleId/lessons/:lessonNumber',
    redirectTo: 'ruchika/grade3/math/modules/:moduleId/lessons/:lessonNumber'
  },
  { path: 'ruchika-grade3/modules/:moduleId', redirectTo: 'ruchika/grade3/math/modules/:moduleId' },
  { path: 'ruchika-grade3/search', redirectTo: 'ruchika/grade3/math/search' },
  { path: 'ruchika-grade3', redirectTo: 'ruchika/grade3/math', pathMatch: 'full' },
  {
    path: 'modules/:moduleId/lessons/:lessonNumber/problem-set/:problemSetMode',
    redirectTo: 'ruchika/grade3/math/modules/:moduleId/lessons/:lessonNumber/problem-set/:problemSetMode'
  },
  {
    path: 'modules/:moduleId/lessons/:lessonNumber/:problemSection',
    redirectTo: 'ruchika/grade3/math/modules/:moduleId/lessons/:lessonNumber/:problemSection'
  },
  {
    path: 'modules/:moduleId/lessons/:lessonNumber',
    redirectTo: 'ruchika/grade3/math/modules/:moduleId/lessons/:lessonNumber'
  },
  { path: 'modules/:moduleId', redirectTo: 'ruchika/grade3/math/modules/:moduleId' },
  { path: '**', redirectTo: 'ruchika/grade3' }
];
