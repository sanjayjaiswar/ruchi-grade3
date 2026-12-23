import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
const root = new URL('../src/app/pages/iready-interactive/', import.meta.url);
const read = name => fs.readFileSync(new URL(name, root), 'utf8');
const { outputText } = ts.transpileModule(read('iready-area-lab.data.ts'), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
const { AREA_ACTIVITIES, AREA_PAGE_SUPPORT } = await import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'));
const keys = [...read('iready-volume1-problems.ts').matchAll(/key: '(v1-u3-l15-s[^']+)'/g)].map(m => m[1]);
assert.equal(keys.length, 10);
assert.deepEqual(Object.keys(AREA_ACTIVITIES).sort(), keys.sort());
const expected = [24,15,18,4,6,4,4,30,42,4];
Object.values(AREA_ACTIVITIES).forEach((activity, i) => {
  assert.equal(activity.practice[1], expected[i]);
  assert.ok(activity.examples.length);
  activity.examples.forEach(({mode, models}) => {
    assert.equal(models.length, ['compare','subtract'].includes(mode) ? 2 : 1);
    models.forEach(([,across,down]) => assert.ok([across,down].every(x => Number.isInteger(x) && x >= 1 && x <= 10)));
    if (mode === 'subtract') {
      assert.ok(models[1][1] + 1 <= models[0][1] && models[1][2] + 2 <= models[0][2]);
    }
  });
});
assert.deepEqual(AREA_ACTIVITIES['v1-u3-l15-s4-problems-1-3'].examples.slice(0,2).map(e => e.models[0][1]*e.models[0][2]),[72,25]);
assert.deepEqual(Object.keys(AREA_PAGE_SUPPORT).map(Number), Array.from({length:20},(_,i)=>327+i));
assert.deepEqual(AREA_PAGE_SUPPORT[345].extras.map(e=>e.models[0][1]*e.models[0][2]), [42, 12]);
assert.match(read('iready-interactive.html'), /selectedLessonNumber === 15 \? 'Area Lab' : 'Visual Lab'/);
console.log('Area Lab: all 10 Lesson 15 activities, practice keys and tile bounds verified.');
