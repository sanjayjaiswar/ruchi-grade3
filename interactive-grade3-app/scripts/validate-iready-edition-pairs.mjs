import assert from 'node:assert/strict';
import fs from 'node:fs';
import { editionPages, pairedTeacherPages } from '../src/app/pages/iready-interactive/iready-edition-page-pairs.ts';
const d='src/app/pages/iready-interactive/';
const {problems}=JSON.parse(fs.readFileSync(d+'iready-volume1-problems.evidence.json','utf8'));
const {spreads}=JSON.parse(fs.readFileSync(d+'iready-volume1-teacher-provenance.json','utf8'));
for(const problem of problems) {
  const pages=editionPages(problem.printedPages);
  const spread=spreads.find(x=>x.lesson===problem.lesson && pages.every(p=>editionPages(x.studentPages).includes(p)));
  assert(spread, problem.key);
  const student=editionPages(spread.studentPages), teacher=editionPages(spread.teacherGuidePages);
  assert.deepEqual(pairedTeacherPages(pages,spread.studentPages,spread.teacherGuidePages),pages.map(p=>teacher[student.indexOf(p)]),problem.key);
}
assert.deepEqual(pairedTeacherPages([350],'349–350','558–559'),[559]);
assert.deepEqual(pairedTeacherPages([349,350],'349–350','558'),[]);
assert.deepEqual(pairedTeacherPages([400],'349–350','558–559'),[]);
console.log('Verified student/teacher alignment for '+problems.length+' Volume 1 activities, including second-page-only activities and unknown mappings.');
