import assert from 'node:assert/strict';
import { build } from 'esbuild';

const output = await build({
  stdin: {
    contents: "export { IReadyFractionLab } from './src/app/pages/iready-interactive/iready-fraction-lab';",
    resolveDir: process.cwd(),
  },
  bundle: true, format: 'esm', platform: 'node', write: false,
});
const { IReadyFractionLab } = await import('data:text/javascript;base64,' +
  Buffer.from(output.outputFiles[0].text).toString('base64'));

const lab = new IReadyFractionLab();
for (const parts of lab.partCounts) {
  lab.chooseParts(parts);
  assert.equal(lab.marks.length, parts + 1);
  assert.equal(lab.x(0), 0);
  assert.equal(lab.x(parts), 100);
  assert.equal(lab.hops, 0);
  for (let n = 1; n <= parts; n++) {
    assert(Math.abs(lab.x(n) - lab.x(n - 1) - 100 / parts) < 1e-9);
    lab.hop(1);
    assert.equal(lab.landingLabel, `${n}/${parts}`);
  }
  lab.hop(1);
  assert.equal(lab.hops, parts);
  assert.equal(lab.atEnd, true);
  assert.equal(lab.label(parts), '1');
  lab.resetHops();
  lab.hop(-1);
  assert.equal(lab.hops, 0);
  const tested = new Set();
  for (let n = 0; n < parts; n++) {
    tested.add(lab.target);
    assert(lab.choices.includes(lab.target));
    assert(lab.choices.every(mark => mark >= 0 && mark <= parts));
    lab.selectGuess(lab.choices.find(mark => mark !== lab.target));
    lab.check();
    lab.showAnswer();
    assert.equal(lab.hops, 0, 'wrong answer must not expose the position');
    lab.selectGuess(lab.target);
    lab.check();
    lab.showAnswer();
    assert.equal(lab.hops, lab.target);
    lab.resetHops();
    lab.newPrediction();
  }
  assert.equal(tested.size, parts, 'practice must cycle over every nonzero landing');
}

lab.session = 3;
lab.page = 495;
lab.ngOnChanges();
assert.equal(lab.parts, 8);
lab.hop(1);
lab.selectGuess(lab.target);
lab.check();
lab.page = 496;
lab.ngOnChanges();
assert.equal(lab.hops, 0);
assert.equal(lab.guess, null);
assert.equal(lab.checked, false);
assert(lab.choices.includes(lab.target));
console.log('Lesson 21: checked equal spacing, both hop boundaries, all prediction landings, and page-change reset.');
