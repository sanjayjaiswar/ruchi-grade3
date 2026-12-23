import assert from 'node:assert/strict';
import { build } from 'esbuild';

const {outputFiles} = await build({
  stdin:{contents:`
    export { SPELLING_SOLUTIONS } from './src/app/pages/spelling/spelling-solutions';
    export { writingWordsUsed } from './src/app/pages/spelling/spelling-writing-word-banks';
    export { WRITING_GUIDES } from './src/app/pages/spelling/how-to-solve/writing-guides';
    export { methodsFor } from './src/app/pages/spelling/how-to-solve/lesson-methods';
  `,resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',write:false,logLevel:'silent'
});
const { SPELLING_SOLUTIONS, writingWordsUsed, methodsFor, WRITING_GUIDES } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].text).toString('base64'));
// Printed rules counted from the pinned Student Worktext page images/PDF.
// The companion key marks these 30 activities and two word-construction pages as variable.
const ruledLines = {
  9:7,13:9,17:5,21:6,25:6,31:5,35:7,39:7,43:7,49:5,
  53:7,57:5,63:7,67:8,71:7,77:3,81:7,85:6,89:7,95:5,
  99:7,103:4,109:8,113:8,117:9,121:6,127:7,131:7,135:7,139:7
};
const seen = new Set();
let shortWords = 0;
for (const [lesson, pages] of Object.entries(SPELLING_SOLUTIONS)) {
  assert.equal(pages.length,4,'workbook pages in Lesson '+lesson);
  let open = 0;
  for (const [index,sheet] of pages.entries()) {
    for (const item of sheet.sections) {
      if (item.sample) {
        open++;
        assert.equal(item.lineLimit,ruledLines[sheet.page],'actual ruled lines on '+sheet.page);
        const lines = item.items[0].answer.split('\n');
        assert.equal(lines.length,item.lineLimit,'fills the exact worksheet line count on '+sheet.page);
        assert.ok(lines.every(line=>line.trim().length>=3 && line.trim().length<=46),'handwriting-sized line on '+sheet.page);
        const words = writingWordsUsed(sheet.page,item.items[0].answer);
        assert.ok(words.length>=4,'at least four distinct printed words on '+sheet.page+'; saw '+words);
        assert.ok(methodsFor(+lesson,index).some(m=>m.kind==='plan'),'original writing method mapping on '+sheet.page);
        const guide=WRITING_GUIDES[sheet.page];
        assert.ok(guide && guide.ideas.length===3 && ['details','order','format'].includes(guide.organizer),'real organizer on '+sheet.page);
        const selected=guide.ideas.flatMap(part=>part.words);
        assert.equal(writingWordsUsed(sheet.page,selected.join(' | ')).length,new Set(selected).size,'guide uses only words from the printed box on '+sheet.page);
        assert.ok(new Set(selected).size>=4,'guide gives at least four relevant choices on '+sheet.page);
        assert.ok(guide.edit.before!==guide.edit.after && guide.edit.why.length>35 && guide.tryIt.length>35,'substantive revision and transfer on '+sheet.page);
        assert.notEqual(guide.edit.after,item.items[0].answer,'guide is not the full sample');
        seen.add(sheet.page);
      }
      if ([70,76].includes(sheet.page) && item.title==='Fun with Words') {
        const wanted = sheet.page===70 ? 4 : 5;
        assert.equal(item.items.length,sheet.page===70 ? 6 : 8,'number of open letter rows');
        for (const row of item.items) {
          const bank=row.prompt.split('. ')[1];
          const words=row.answer.split(', ');
          const fits = word=>{
            const available=Array.from(bank);
            return Array.from(word).every(letter=>{
              const i=available.indexOf(letter);
              if(i<0)return false;
              available.splice(i,1);
              return true;
            });
          };
          assert.ok(new Set(words).size>=wanted && words.every(w=>fits(w) && w.length >= (sheet.page===70 ? 2 : 3)),'worked letter row '+sheet.page+' '+row.prompt);
          shortWords++;
        }
        assert.ok(methodsFor(+lesson,index).some(m=>m.kind==='tiles'),'existing tile walkthrough on '+sheet.page);
      }
    }
  }
  assert.equal(open,1,'verified writing model count for Lesson '+lesson);
}
assert.equal(seen.size,30);
assert.deepEqual(Object.keys(WRITING_GUIDES).map(Number),Object.keys(ruledLines).map(Number));
assert.equal(shortWords,14);
const meal=SPELLING_SOLUTIONS[17].find(p=>p.page===81).sections.find(s=>s.sample);
assert.deepEqual(writingWordsUsed(81,meal.items[0].answer),['rice','sauce','spice','juice']);
console.log('PASS: 30 original writing prompts, exact printed line budgets, distinct word-bank terms, 30 complete samples and 30 separate lesson-specific planners, and 14 valid open word-building rows.');
