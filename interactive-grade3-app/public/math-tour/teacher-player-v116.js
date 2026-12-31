import {createRecordingCache} from '../scratch-tour/audio-track.js?v=1';
import {installTimelineArrowSeek} from '../player-keyboard-seek.js?v=1';
import { labs, model } from './explore.js';
import { curriculum } from './curriculum.js';
import { worlds, chapters } from './course.js';
import { draw } from './art.js';
import { books } from './books.js';
import { teacherExercise } from './teacher-exercises.js';
const $ = (id) => document.getElementById(id);
const glyphs = {
  map: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17m6-14v17',
  list: 'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  book: 'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',
  home: 'M2 11L12 2l10 9M5 10v11h5v-7h4v7h5V10',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
  moon: 'M21 14A9.5 9.5 0 0 1 10 3 9.5 9.5 0 1 0 21 14Z',
  play: 'M7 4L20 12 7 20Z',
  pause: 'M6 4h4v16H6zM15 4h4v16h-4z',
  prev: 'M19 5L9 12l10 7zM5 5v14',
  next: 'M5 5l10 7-10 7zM19 5v14',
  volume: 'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',
  replay: 'M4 11a8.5 8.5 0 1 1 1 6M4 4v7h7',
  close: 'M5 5l14 14M19 5 5 19',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  exit: 'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3',
  check: 'M4 12l5 5L20 6',
  external: 'M12 5H4v15h15v-8 M12 12L21 3M14 3h7v7',
};
const icon = (name) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="${['play', 'pause', 'prev', 'next'].includes(name) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[name]}"/></svg>`;
const control = (id, name, label, text = '') => {
  let b = $(id);
  b.innerHTML = icon(name) + text;
  b.title = label;
  b.setAttribute('aria-label', label);
};
document.querySelectorAll('[data-icon]').forEach((b) => {
  b.innerHTML = icon(b.dataset.icon) + b.textContent;
  if (b.ariaLabel) b.title = b.ariaLabel;
});
function save(id, val) {
  try {
    localStorage.setItem('orbit3.' + id, JSON.stringify(val));
  } catch {}
}
function get(id, def) {
  try {
    return JSON.parse(localStorage.getItem('orbit3.' + id)) ?? def;
  } catch {
    return def;
  }
}
let activeExercise = null;
// Replace the image on page changes; late responses cannot display under new labels.
function loadSourceImage(imageId, statusId, url, alt) {
  const prev = $(imageId);
  if (prev.getAttribute('src') === url && !prev.dataset.failed) return;
  const status = $(statusId);
  status.hidden = false;
  status.textContent = 'Loading source…';
  const img = new Image();
  img.id = imageId;
  img.alt = alt;
  img.hidden = true;
  prev.replaceWith(img);
  img.onload = () => {
    if ($(imageId) !== img) return;
    img.hidden = false;
    status.hidden = true;
  };
  img.onerror = () => {
    if ($(imageId) !== img) return;
    img.dataset.failed = 'true';
    status.textContent = 'Page unavailable. Open the source link to retry.';
  };
  img.src = url;
}
function showExerciseCue(i) {
  if (!activeExercise) return;
  const evidence = activeExercise;
  const isGuide = i === 2;
  const kind = isGuide ? 'teacher' : 'student';
  $('sourceStage').textContent = isGuide ? 'Teacher Guide · worked guidance' : i === 1 ? 'Connect the page to the model' : 'Start with the Worktext';
  const url = evidence.urls[kind];
  const alt = isGuide ? 'Teacher Guide reader page ' + evidence.teacherPage : 'Student Worktext printed page ' + evidence.page;
  loadSourceImage('sourceImage', 'sourceStatus', url, alt);
  $('sourcePreview').title = 'Read full-size ' + alt + ' inside the tour';
}
function showExercise(frame) {
  activeExercise = frame.book ? teacherExercise(frame.n, frame.a.session) : null;
  $('teacherEvidence').hidden = !activeExercise;
  $('paper').classList.toggle('source-worked', !!activeExercise);
  if (!activeExercise) return;
  const e = activeExercise;
  $('teacherEvidence').dataset.sourceDependent = String(e.sourceDependent);
  for (const [id, kind, label] of [
    ['studentSource', 'student', 'Worktext p. ' + e.page],
    ['teacherSource', 'teacher', 'Guide ' + e.teacherPage],
    ['teacherOther', 'other', 'Guide ' + (e.teacherPage === e.teacher ? e.teacher + 1 : e.teacher)],
  ]) {
    $(id).href = e.urls[kind];
    $(id).textContent = label + ' ↗';
  }
  $('sourceNote').textContent = e.open
    ? 'Measure the real object. The animation demonstrates counting units; the book gives no fixed measurement.'
    : e.sourceDependent
      ? 'Use the printed figure to make the decision. The animated model demonstrates the method, not the exact figure.'
      : 'Follow the model as the exercise is solved. Tap the source to read it full size.';
  showExerciseCue(0);
}
function notice(msg) {
  $('toast').hidden = false;
  $('toast').textContent = msg;
  clearTimeout(toastTO);
  toastTO = setTimeout(() => ($('toast').hidden = true), 3800);
}
import { tracks } from './tracks.js';
import { sessions } from './sessions.js';
import { renderModel, blank, escape } from './models.js';
import { fox, flight, scenery } from './pip.js';
import { units } from './concepts.js';
const overviewAt = [];
const legacyPositions = [];
const pad = (n) => String(n).padStart(2, '0'),
  fmt = (x) => {
    x = Math.floor(x);
    return (
      (x >= 3600 ? Math.floor(x / 3600) + ':' + pad(Math.floor(x / 60) % 60) : Math.floor(x / 60)) +
      ':' +
      pad(x % 60)
    );
  };
const frames = [],
  first = [],
  sessionsAt = {},
  bookOf = (n) => (n < 20 ? 1 : 2);
let duration = 0;
function add(file, i, n, slug, title, section, extra = {}) {
  const row = { ...tracks[file][i] };
  if (file === 'overview') {
    file = 'intro-' + i;
    row.start = 0;
  }
  if (!extra.concept) legacyPositions.push(frames.length);
  frames.push({ ...row, n, slug, title, section, file, at: duration, ...extra });
  duration += row.dur;
}
add('overview', 0, 0, 'voyage', 'Follow the math trail', 'Welcome');
for (const c of chapters) {
  const { n, world: w } = c;
  const unit = units.findIndex(([start]) => start === n);
  if (unit >= 0) {
    overviewAt[unit] = frames.length;
    const scenes = units[unit][4];
    scenes.forEach(([file, track, title, render], index) => {
      const slug = 'unit-' + (unit + 1) + (index ? '-' + (index + 1) : '');
      add(
        file,
        track,
        n,
        slug,
        title,
        'Unit ' + (unit + 1) + ' · Concept overview · ' + (index + 1) + ' of ' + scenes.length,
        { concept: render, unit, narration: file },
      );
    });
  }
  // Preserve old bookmarks, including the former measurement transition at lesson 26.
  if (worlds[w][1] === n) {
    if (n === 17) add('overview', w + 1, n, 'map-4', worlds[w][0], 'On our way', { w });
    else legacyPositions.push(n === 26 ? 'measurement' : overviewAt[unit]);
  }
  first[n] = frames.length;
  for (let k = 0; k < 5; k++)
    add(
      'lesson-' + pad(n),
      k,
      n,
      'lesson-' + n + '-' + (k + 1),
      k === 4 ? labs[n - 1][1] : c.title,
      k === 4 ? 'Worked example' : 'Math story',
      { c, k },
    );
  for (const a of sessions.filter((x) => x.lesson === n)) {
    const sid = n + '-' + a.session,
      name = 's' + pad(n) + '-' + pad(a.session),
      source = curriculum[n - 1].sessions[a.session - 1];
    sessionsAt[sid] = frames.length;
    add(name, 0, n, 'book-' + sid, source[3], 'Teacher-guided book exercise', { a, book: true, sid, source });
    add(name, 1, n, 'try-' + sid, a.title, 'Extra practice with Pip', { a, sid, source });
  }
}
legacyPositions[legacyPositions.indexOf('measurement')] = overviewAt[4];
first[34] = frames.length;
add('closing', 0, 34, 'finish', 'Look how far you’ve come!', 'Finish');
const last = frames.length - 1;
const scopes = ['All', 'Book 1', 'Book 2'],
  bounds = [
    [0, frames.length],
    [1, overviewAt[3]],
    [overviewAt[3], last],
  ];
const audio = new Audio(),
  reduced = matchMedia('(prefers-reduced-motion: reduce)');
audio.preload = 'auto';
audio.preservesPitch = true;
let scope = 0,
  pos = -1,
  elapsed = 0,
  part = -1,
  value,
  playing = false,
  raf,
  toastTO,
  linkTimer,
  token = 0,
  animations = [],
  activeFile = '',
  finished = false,
  modalResume = false,
  mode = '',
  attempted = false,
  wasPlaying = false;
let guided = get('guided', true),
  cc = get('cc', true),
  stars = new Set(get('starsV2', []));
const frame = () => frames[pos],
  begin = () => bounds[scope][0],
  end = () => bounds[scope][1],
  offset = (i) => frames[i]?.at ?? duration,
  total = () => offset(end()) - offset(begin());
const scopeName = () => scopes[scope],
  done = () => stars.size;
$('mascot').innerHTML = fox;
$('balloon').innerHTML = flight;
document.querySelectorAll('.sky').forEach((e) => (e.innerHTML = scenery));
function journey() {
  const old = get('journey', null);
  if (!old) return null;
  const pos = old.slug ? frames.findIndex((f) => f.slug === old.slug) : legacyPositions[old.pos];
  if (!frames[pos]) return null;
  return { pos, elapsed: old.elapsed };
}
function welcome(s = 0) {
  control('zoom', 'full', 'Enlarge drawing');
  stop();
  clearPractice();
  scope = s;
  pos = -1;
  $('welcome').hidden = false;
  $('player').hidden = true;
  document.body.classList.remove('zoom');
  history.replaceState(null, '', location.pathname + location.search);
  $('scopes').innerHTML = scopes
    .map((title, i) => `<button data-scope="${i}" aria-pressed="${scope === i}">${title}</button>`)
    .join('');
  const items = sessions.filter((a) => !scope || bookOf(a.lesson) === scope);
  $('stats').innerHTML =
    `<strong>${new Set(items.map((a) => a.lesson)).size} lessons</strong> · ${items.length} sessions &nbsp; <span>${fmt(total())} narration + your practice time</span>`;
  $('units').innerHTML = units
    .map(([a, b, title, badge], i) =>
      scope && bookOf(a) !== scope
        ? ''
        : `<button class="unit u${i}" data-unit="${i}"><b>${badge}</b><span><small>Unit ${i + 1} · Book ${bookOf(a)} · Lessons ${a}-${b}</small>${title}</span></button>`,
    )
    .join('');
  const r = journey();
  $('resume').hidden = !r || !frames[r.pos] || r.pos < begin() || r.pos >= end();
  if (!$('resume').hidden)
    $('resume').textContent = frames[r.pos].concept
      ? 'Continue unit ' + (frames[r.pos].unit + 1)
      : 'Continue' +
        (frames[r.pos].n > 0 && frames[r.pos].n < 34 ? ' lesson ' + frames[r.pos].n : '');
  window.scrollTo(0, 0);
}
$('home').onclick = () => welcome();
$('start').onclick = () => go(begin(), 0, true);
$('resume').onclick = () => {
  const r = journey();
  if (r) go(r.pos, r.elapsed, true);
};
$('scopes').onclick = (e) => {
  const b = e.target.closest('[data-scope]');
  if (b) welcome(+b.dataset.scope);
};
$('units').onclick = (e) => {
  const b = e.target.closest('[data-unit]');
  if (b) contents(+b.dataset.unit);
};
$('scope').onclick = () => welcome(scope);
$('current').onclick = () => (frame().concept ? contents(frame().unit) : contents(null, frame().n));
const svg = (pic, box = '0 0 640 310') =>
  `<svg class="diagram live" viewBox="${box}" aria-hidden="true">${pic}</svg>`;
function scene() {
  const f = frame(),
    { n, a, c, k, section, title } = f,
    lesson = n > 0 && n < 34;
  if ($('player').hidden) window.scrollTo(0, 0);
  $('player').hidden = false;
  $('paper').classList.toggle('illustration', !a);
  showExercise(f);

  $('welcome').hidden = true;
  $('scope').innerHTML = icon('map') + scopeName();
  $('current').textContent = f.concept
    ? 'Unit ' + (f.unit + 1) + ' · ' + units[f.unit][2]
    : lesson
      ? 'Lesson ' + n + ' · ' + curriculum[n - 1].title
      : '33 lessons';
  $('pages').hidden = !lesson || !!f.concept;
  $('part').textContent =
    (a
      ? 'Book ' +
        bookOf(n) +
        ' · Session ' +
        a.session +
        ' of ' +
        curriculum[n - 1].sessions.length +
        ' · '
      : c
        ? 'Book ' + bookOf(n) + ' · Lesson ' + n + ' · '
        : '') + section;
  $('title').textContent = title;
  $('try').hidden = !c && !a && !f.concept;
  $('try').innerHTML = f.concept
    ? 'Explore with Pip'
    : a && f.book
      ? 'Try the model'
      : a
        ? 'Your turn'
        : k === 4
          ? 'Move the pieces'
          : 'Quick puzzle';
  $('steps').innerHTML =
    f.parts
      .map(
        (p, i) =>
          `<button data-part="${i}" aria-label="Play step ${i + 1}" title="${escape(p[1]).replaceAll('"', '&quot;')}">${i + 1}</button>`,
      )
      .join('') +
    `<span>${f.concept ? 'Pip’s unit preview' : f.book ? 'Book exercise' : a ? 'Extra practice' : k === 4 ? 'Example' : 'Listen & watch'}</span>`;
  $('board').innerHTML = c && k < 4 ? draw(n, k) : '';
  $('equation').textContent = c && k < 4 ? c.labels[k] : '';
  part = -1;
  value = null;
  animations = [];
  attempted = false;
  finished = false;
  if (c && k < 4) freeze();
  $('scrub').max = total();
  $('prev').disabled = pos === begin();
  clearTimeout(linkTimer);
  linkTimer = setTimeout(() => {
    if (pos >= 0) history.replaceState(null, '', '#' + frame().slug);
  }, 140);
  if (!$('script').hidden) transcript();
}
function showModel(res) {
  $('board').innerHTML = svg(res.pic, res.view || '0 0 640 310');
}
function freeze() {
  animations = $('board').getAnimations({ subtree: true });
  for (const anim of animations) {
    anim.pause();
    anim.currentTime = reduced.matches ? 100000 : 0;
  }
}
const clamp = (x) => Math.min(1, Math.max(0, x));
function update(force = false) {
  if (pos < 0 || mode) return;
  const f = frame(),
    { parts, a, n, c, k } = f;
  const i = Math.max(
      0,
      parts.findLastIndex(([at]) => at <= elapsed),
    ),
    diff = elapsed - parts[i][0],
    span = (parts[i + 1]?.[0] ?? f.dur) - parts[i][0];
  const change = i !== part || force;
  if (!c && !a && f.n === 0) {
    const ix = diff < 2.9 && i === 0 ? 0 : diff < 4.16 && i === 0 ? 1 : i === 0 ? 2 : 3;
    if (value !== ix || change) {
      value = ix;
      const art = [
        [4, 0],
        [14, 3],
        [19, 1],
        [4, 3],
      ][ix];
      $('board').innerHTML = draw(...art);
      $('equation').textContent = [
        'Count the kites',
        'Cover the rug',
        'Read a graph',
        'Our math adventure',
      ][ix];
      freeze();
    }
  }
  if (change) {
    part = i;
    showExerciseCue(i);
    $('oneLine').textContent = parts[i][1];
    $('board').setAttribute('aria-label', parts[i][1]);
    for (let b of $('steps').querySelectorAll('button'))
      b.setAttribute('aria-current', +b.dataset.part === i);
    for (let b of $('script').querySelectorAll('button'))
      b.setAttribute('aria-current', +b.dataset.part === i);
    if (!c && !a && !f.concept && n !== 0) {
      const art =
        n === 34
          ? [
              [4, 0],
              [19, 2],
              [33, 3],
            ][i]
          : [
              [19, 0],
              [19, 1],
            ][i];
      $('board').innerHTML = draw(...art);
      $('equation').textContent = chapters[art[0] - 1].labels[art[1]];
      freeze();
    }
  }
  const chunks = parts[i][3];
  if (chunks) {
    const line = chunks.findLast(([when]) => when <= diff)?.[1] ?? chunks[0][1];
    if ($('oneLine').textContent !== line) $('oneLine').textContent = line;
  }
  if (f.concept) {
    const t =
      i + (reduced.matches ? 0.9999 : Math.min(0.9999, Math.floor((diff / span) * 120) / 120));
    if (value !== t || change) {
      value = t;
      paintConcept(f, t);
    }
  } else if (k === 4) {
    const to = parts[i][2],
      from = i ? parts[i - 1][2] : to;
    const v = reduced.matches
      ? to
      : Math.round(from + (to - from) * clamp(diff / Math.min(2, span * 0.65)));
    if (value !== v || change) {
      value = v;
      labArt(n, v, i);
    }
  } else if (a) {
    const levels = f.book
      ? [0, 0.32, 1.12, 2]
      : a.model.variant === 'round'
        ? [0, 0.15, 0.55, 1, 2]
        : a.model.variant === 'estimate'
          ? [0, 0.15, 1, 1.7, 2]
          : [0, 0.14, 0.85, 1.48, 2];
    let t = reduced.matches ? 1 : clamp(diff / (span * 0.77));
    t = t * t * (3 - 2 * t);
    const p = Math.round((levels[i] + (levels[i + 1] - levels[i]) * t) * 100) / 100;
    if (p !== value || change) {
      value = p;
      const result = renderModel(a, f.book, p);
      showModel(result);
      $('equation').textContent = i === parts.length - 1 && p > 1.85 ? (f.book && activeExercise?.open ? 'Count the units to find your measurement.' : result.result) : '';
    }
  }
  for (const anim of animations)
    if (!reduced.matches) anim.currentTime = (a || c ? elapsed : diff) * 1000;
  const now = f.at - offset(begin()) + elapsed;
  $('scrub').value = now;
  $('scrub').style.setProperty('--pos', (100 * now) / total() + '%');
  const time = fmt(now) + ' / ' + fmt(total());
  if ($('clock').textContent !== time) {
    $('clock').textContent = time;
    $('scrub').setAttribute('aria-valuetext', time);
  }
}
function labArt(n, v, i = 99) {
  let { pic, eq, why } = model(n, v);
  if (n === 14 && v === 0 && i < 2) {
    pic +=
      '<rect x="151" y="62" width="46" height="46" rx="3" fill="#2283da"/><rect x="178" y="62" width="46" height="46" rx="3" fill="#ffb544" opacity=".85"/><rect x="178" y="62" width="19" height="46" fill="#ed3145"/>';
    eq = 'Overlap counts the red strip twice';
  }
  $('board').innerHTML = svg(pic, '0 0 540 222');
  const g = $('board').firstElementChild,
    b = g.getBBox();
  if (
    b.width > 0 &&
    b.height > 0 &&
    (b.x < 0 ||
      b.y < 0 ||
      b.x + b.width > 540 ||
      b.y + b.height > 222 ||
      [4, 6, 7, 9, 10, 11, 12, 14, 15, 17].includes(n))
  )
    g.setAttribute('viewBox', [b.x - 14, b.y - 9, b.width + 28, b.height + 18].join(' '));
  $('equation').textContent = eq;
  return why;
}
function controls() {
  control('play', playing ? 'pause' : 'play', playing ? 'Pause' : finished ? 'Play again' : 'Play');
  $('play').disabled = !!mode;
  $('mode').textContent = guided ? 'Guided' : 'Watch';
  $('mode').title = guided
    ? 'Pause for puzzles. Switch to continuous playback.'
    : 'Play continuously. Switch to guided practice.';
  $('cc').setAttribute('aria-pressed', cc);
  $('oneLine').hidden = !cc;
  $('stars').textContent = '★ ' + done();
}
function saveTime() {
  if (pos >= 0 && !finished) save('journey', { pos, slug: frame().slug, elapsed });
}
function stop() {
  token++;
  $('play').removeAttribute('aria-busy');
  audio.pause();
  cancelAnimationFrame(raf);
  playing = false;
  saveTime();
  controls();
}
function speed() {
  audio.playbackRate = Number($('speed').value);
  audio.defaultPlaybackRate = audio.playbackRate;
  audio.preservesPitch = true;
}
const recordings = createRecordingCache();
const audioPath = file => 'audio/' + file + '.mp3';
recordings.prefetch(audioPath('intro-0'));
async function start() {
  if (mode || pos < 0) return;
  if (finished) return go(begin(), 0, true);
  const id = ++token, f = frame();
  playing = true;
  controls();
  $('play').setAttribute('aria-busy', 'true');
  try {
    const path = audioPath(f.file), next = frames.slice(pos + 1, end()).find(x => x.file !== f.file), nextPath = next ? audioPath(next.file) : null;
    const url = await recordings.get(path);
    if (id !== token) return;
    if (activeFile !== f.file || audio.src !== url) {
      activeFile = f.file; audio.src = url; audio.load();
    }
    recordings.retain([path,nextPath]); recordings.prefetch(nextPath);
    speed();
    if (audio.readyState < 1) await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Audio timed out')),10000);audio.addEventListener('loadedmetadata',()=>{clearTimeout(timer);resolve()},{once:true});audio.addEventListener('error',()=>{clearTimeout(timer);reject(Error('Audio unavailable'))},{once:true});});
    if (id !== token) return;
    audio.currentTime = Math.min(audio.duration, f.start + elapsed);
    await audio.play();
    if (id !== token) return;
    $('play').removeAttribute('aria-busy'); tick(id);
  } catch(e) {
    if (id !== token) return;
    stop(); activeFile='';
    notice(e.name === 'NotAllowedError' ? 'Press play to continue.' : 'Audio could not load. Press play to retry.');
  }
}
function tick(id) {
  if (id !== token || !playing) return;
  const f = frame();
  if (!audio.seeking) {
    elapsed = Math.max(0, Math.min(f.dur, audio.currentTime - f.start));
    if (f.a && !f.book && guided && !attempted && elapsed >= f.parts[3][0] - 0.25) {
      elapsed = f.parts[3][0];
      quiz(true);
      return;
    }
    if (elapsed >= f.dur - 0.008 || audio.ended) {
      elapsed = f.dur;
      update();
      if (pos + 1 >= end()) return finish();
      if (
        frames[pos + 1].file === activeFile &&
        !audio.ended &&
        Math.abs(frames[pos + 1].start - f.start - f.dur) < 0.002
      ) {
        pos++;
        scene();
        elapsed = Math.max(0, audio.currentTime - frame().start);
        update(true);
        saveTime();
      } else return go(pos + 1, 0, true);
    } else update();
  }
  raf = requestAnimationFrame(() => tick(id));
}
function finish() {
  stop();
  finished = true;
  controls();
  save('journey', null);
  panel(
    'You made it!',
    `<div class="prize">${fox}<h3>${scopeName()} complete</h3><p>You’ve collected ${done()} of 129 session stars.</p><button class="go" id="again">Pick a lesson</button></div>`,
  );
  $('again').onclick = () => {
    dismiss(false);
    welcome();
  };
}
function go(i, t = 0, run = playing) {
  if (!frames[i]) return;
  stop();
  clearPractice();
  pos = i;
  if (i < begin() || i >= end()) scope = 0;
  elapsed = Math.min(Math.max(0, t), frame().dur);
  scene();
  attempted = !!frame().sid && elapsed >= frame().parts[3]?.[0];
  update(true);
  controls();
  saveTime();
  if (run) start();
}
function toggle() {
  if (!mode) playing ? stop() : start();
}
$('play').onclick = toggle;
$('prev').onclick = () => go(Math.max(begin(), pos - 1));
$('next').onclick = () => (pos + 1 >= end() ? finish() : go(pos + 1));
$('replay').onclick = () => go(pos, 0, true);
$('speed').onchange = speed;
$('cc').onclick = () => {
  cc = !cc;
  save('cc', cc);
  controls();
};
$('mode').onclick = () => {
  guided = !guided;
  save('guided', guided);
  controls();
  notice(
    guided
      ? 'Pip will pause for each puzzle.'
      : 'Watch straight through. Tap Your turn to stop for a puzzle.',
  );
};
let scrubResume = false;
$('scrub').oninput = () => {
  scrubResume ||= playing;
  const t = offset(begin()) + Number($('scrub').value);
  const i = Math.min(
    end() - 1,
    frames.findLastIndex((f) => f.at <= t),
  );
  go(i, t - offset(i), false);
};
$('scrub').onchange = () => {
  if (scrubResume) start();
  scrubResume = false;
};
function playPart(e) {
  const b = e.target.closest('button[data-part]');
  if (b) go(pos, frame().parts[+b.dataset.part][0], true);
}
$('steps').onclick = $('script').onclick = playPart;
function transcript() {
  $('script').innerHTML =
    '<h2>' +
    escape(frame().title) +
    '</h2>' +
    frame()
      .parts.map(
        ([t, line], i) =>
          `<button data-part="${i}" aria-current="${i === part}"><b>${fmt(frame().at + t - offset(begin()))}</b>${escape(line)}</button>`,
      )
      .join('');
}
$('transcript').onclick = () => {
  const show = $('script').hidden;
  $('script').hidden = !show;
  $('transcript').setAttribute('aria-pressed', show);
  if (show) {
    transcript();
    $('script').scrollIntoView({ block: 'nearest' });
  } else window.scrollTo(0, 0);
};
$('zoom').onclick = () => {
  const z = document.body.classList.toggle('zoom');
  control('zoom', z ? 'exit' : 'full', z ? 'Shrink drawing' : 'Enlarge drawing');
};
$('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $('zoom').click();
  }
};
document.onfullscreenchange = () =>
  control(
    'full',
    document.fullscreenElement ? 'exit' : 'full',
    document.fullscreenElement ? 'Exit full screen' : 'Full screen',
  );
function clearPractice() {
  $('board').onpointerdown = $('board').onpointermove = $('board').onpointerup = null;
  $('board').classList.remove('draggable');
  $('board').removeAttribute('title');
  mode = '';
  $('practice').hidden = true;
  $('practice').replaceChildren();
  $('lesson').classList.remove('trying');
  $('caption').hidden = $('action').hidden = false;
  $('play').disabled = false;
}
function bindDrawing(slider) {
  const board = $('board');
  board.classList.add('draggable');
  board.title = 'Slide across the picture to change it';
  const apply = (e) => {
    const box = board.getBoundingClientRect();
    slider.value = String(
      Math.round(clamp((e.clientX - box.left) / box.width) * Number(slider.max)),
    );
    slider.dispatchEvent(new Event('input'));
  };
  board.onpointerdown = (e) => {
    board.setPointerCapture(e.pointerId);
    apply(e);
  };
  board.onpointermove = (e) => {
    if (board.hasPointerCapture(e.pointerId)) apply(e);
  };
  board.onpointerup = (e) => {
    if (board.hasPointerCapture(e.pointerId)) board.releasePointerCapture(e.pointerId);
  };
}
function practice(kind) {
  if (kind === 'quiz') {
    $('board').onpointerdown = $('board').onpointermove = $('board').onpointerup = null;
    $('board').classList.remove('draggable');
    $('board').removeAttribute('title');
  }
  if (!mode) wasPlaying = playing;
  stop();
  mode = kind;
  $('action').hidden = $('caption').hidden = true;
  $('practice').hidden = false;
  $('lesson').classList.add('trying');
  if (document.body.classList.contains('zoom')) $('zoom').click();
  controls();
}
function back(run = wasPlaying) {
  const tried = attempted;
  clearPractice();
  scene();
  attempted = tried;
  update(true);
  controls();
  if (run) start();
}
function quiz(auto = false) {
  const { a, c, sid } = frame();
  practice('quiz');
  const [q, correct, ...distractors] = a
    ? a.question
    : [c.q, c.opts[c.index], ...c.opts.filter((_, i) => i !== c.index)];
  const options = [...distractors];
  options.splice((pos + Math.floor(pos / 3)) % 3, 0, correct);
  const hint = a ? a.hint : c.hint;
  if (a) {
    // Stop on a complete, countable arrangement without revealing the answer.
    const { kind, variant } = a.model;
    const pose =
      kind === 'place'
        ? 1.1
        : variant === 'round' || variant === 'table'
          ? 0.95
          : kind === 'clock' && variant !== 'read'
            ? 0
            : variant === 'missing-side'
              ? 1.42
              : variant === 'subtract'
                ? 1
                : kind === 'story'
                  ? 1.3
                  : 2;
    const m = renderModel(a, false, pose);
    if (kind === 'clock') m.pic = m.pic.replace(/<text[^>]*y="276"[^>]*>.*?<\/text>/g, '');
    showModel(m);
    $('equation').textContent = '';
  }
  $('practice').innerHTML =
    `<h2>${escape(q)}</h2><div class="choices">${options.map((o, i) => `<button data-option="${i}">${escape(o)}</button>`).join('')}</div><div id="feedback" role="status"></div><div class="tools"><button id="hint">${fox}Hint</button>${a ? '<button id="explore">Move the pieces</button>' : ''}<button id="explain">${auto ? 'Show me how' : 'Back to story'}</button></div>`;
  $('hint').onclick = () => {
    $('feedback').textContent = hint;
  };
  $('explain').onclick = () => {
    if (auto) attempted = true;
    back(auto || wasPlaying);
  };
  if (a) $('explore').onclick = () => sandbox(() => quiz(auto));
  $('practice')
    .querySelectorAll('[data-option]')
    .forEach(
      (b) =>
        (b.onclick = () => {
          if (options[+b.dataset.option] !== correct) {
            b.disabled = true;
            $('feedback').textContent = 'Try again. ' + hint;
            return;
          }
          b.classList.add('won');
          $('practice')
            .querySelectorAll('[data-option]')
            .forEach((x) => (x.disabled = true));
          const fresh = a && !stars.has(sid);
          if (a) {
            stars.add(sid);
            save('starsV2', [...stars]);
            controls();
            attempted = true;
          }
          $('feedback').textContent =
            (fresh ? '★ A new star! ' : 'That’s right! ') + correct + ' is the answer.';
          const next = $('explain');
          next.textContent = a ? 'Hear why' : 'Continue';
          next.classList.add('go');
          next.onclick = () => {
            if (a) elapsed = frame().parts[3][0];
            back(true);
          };
          next.focus({ preventScroll: true });
        }),
    );
}
function sandbox(returnTo = null) {
  const { a, n, book } = frame();
  practice('lab');
  $('practice').innerHTML =
    '<h2 id="task"></h2><div id="tools" class="tools"></div><div class="tools"><button id="reset">Reset</button><button class="go" id="return">' +
    (returnTo ? 'Back to puzzle' : 'Back to lesson') +
    '</button></div>';
  $('return').onclick = () => (returnTo ? returnTo() : back());
  $('reset').onclick = () => sandbox(returnTo);
  if (!a) {
    const [, title, description, max, init] = labs[n - 1];
    $('task').textContent = description;
    $('tools').innerHTML =
      `<button id="less" aria-label="One less">−</button><input id="adjust" type="range" min="0" max="${max}" value="${init}" aria-label="${escape(description)}"><button id="more" aria-label="One more">+</button>`;
    const slider = $('adjust'),
      draw = () => {
        $('task').textContent = labArt(n, +slider.value);
      };
    slider.oninput = draw;
    bindDrawing(slider);
    $('less').onclick = () => {
      slider.stepDown();
      draw();
    };
    $('more').onclick = () => {
      slider.stepUp();
      draw();
    };
    draw();
    return;
  }
  const t = blank(),
    { kind, variant, values, labels } = a.model,
    [x, y, z] = values;
  let p = 2;
  const render = () => {
    const res = renderModel(a, !!book, p, book ? null : t);
    showModel(res);
    $('equation').textContent = p >= 1.98 ? res.result : '';
    $('board').setAttribute('aria-label', res.result);
  };
  const add = (label, fn) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.onclick = () => {
      fn();
      render();
    };
    $('tools').append(b);
    return b;
  };
  $('task').textContent = book ? frame().parts[0][1] : a.challenge;
  const slider = document.createElement('input');
  Object.assign(slider, { type: 'range', min: 0, max: 200, value: 200 });
  slider.ariaLabel = 'Move through the model';
  slider.oninput = () => {
    p = +slider.value / 100;
    render();
  };
  $('tools').append(slider);
  bindDrawing(slider);
  if (!book) {
    const pair = (label, lo, hi, step = 1) => {
      for (let sign of [-1, 1])
        add((sign < 0 ? '− ' : '+ ') + label, () => {
          p = 2;
          slider.value = 200;
          t.delta = Math.max(lo, Math.min(hi, t.delta + step * sign));
        });
    };
    if (kind === 'line' && variant === 'round')
      pair(
        'Move',
        Math.ceil((x - z) / Math.ceil((y - x) / 10)),
        Math.floor((y - z) / Math.ceil((y - x) / 10)),
      );
    if (kind === 'place') pair('1', -Math.min(10, y), 10);
    if (kind === 'groups' && variant !== 'regroup') {
      const pack = variant === 'pack',
        num = pack ? y : x;
      pair(
        pack ? 'Group size' : variant === 'share' ? 'Share' : 'Row',
        1 - num,
        (variant === 'subtract' ? 10 : 12) - num,
      );
    }
    if (kind === 'fraction') {
      pair('Piece', -x, 2 * y - x);
      if (variant === 'equivalent') add('Split / join', () => (t.choice = 1 - t.choice));
    }
    if (kind === 'clock') pair('Minute', -Math.min(50, y ? y - x : 50), 50);
    if (kind === 'measure')
      variant === 'liquid' ? pair('1 liter', -y - z, x - y - z) : pair('Weight', -z, 9 - z);
    if (kind === 'shape') {
      if (variant === 'attributes') pair('Turn', -24, 24);
      else if (variant === 'equal-area') add('New split', () => t.choice++);
      else pair('Column', 1 - y, 10 - y);
    }
    if (kind === 'graph') {
      if (variant === 'lineplot')
        labels.forEach((l, i) =>
          add('+ ' + l, () => (t.counts[i] = Math.min(7 - values[i + 1], (t.counts[i] || 0) + 1))),
        );
      else {
        pair('Key', 1 - x, 6);
        if (variant === 'both') add('Swap graph', () => (t.choice = 1 - t.choice));
      }
    }
  }
  render();
}
function paintConcept(f, t) {
  const [pic, label] = f.concept(t, f);
  showModel({ pic });
  if ($('equation').textContent !== label) $('equation').textContent = label;
}
function exploreConcept() {
  const f = frame();
  practice('lab');
  $('practice').innerHTML =
    '<h2>Slide to move the pieces back and forth.</h2><div class="tools"><input id="adjust" aria-label="Explore the model" type="range" min="0" max="300"><button class="go" id="return">Back to overview</button></div>';
  const slider = $('adjust');
  slider.value = Math.round((value * 300) / f.parts.length);
  slider.oninput = () => {
    const t = Math.min(f.parts.length - 0.0001, (Number(slider.value) * f.parts.length) / 300);
    paintConcept(f, t);
    $('board').setAttribute('aria-label', f.parts[Math.floor(t)][1]);
    slider.setAttribute('aria-valuetext', $('equation').textContent);
  };
  slider.oninput();
  bindDrawing(slider);
  $('return').onclick = () => back();
}
$('try').onclick = () =>
  frame().concept ? exploreConcept() : frame().book || frame().k === 4 ? sandbox() : quiz();

function panel(title, html) {
  if (!$('panel').open) {
    modalResume = playing;
    stop();
    $('panel').showModal();
  }
  $('panelTitle').textContent = title;
  $('body').innerHTML = html;
  $('body').scrollTop = 0;
}
// Reuse the tour's existing pause/resume dialog. Reading does not move the
// timeline, create another player, or open an unrelated page.
$('sourcePreview').onclick = () => {
  if (!activeExercise) return;
  const e = activeExercise;
  const labels = {
    student: 'Worktext p. ' + e.page,
    teacher: 'Teacher Guide ' + e.teacherPage,
    other: 'Teacher Guide ' + (e.teacherPage === e.teacher ? e.teacher + 1 : e.teacher),
  };
  const initial = $('sourceImage').getAttribute('src') === e.urls.teacher ? 'teacher' : 'student';
  panel('Lesson ' + frame().n + ' · Session ' + frame().a.session + ' · Book pages',
    '<div class="sourceReader"><nav class="sourceReaderTabs" aria-label="Choose source page">' +
    Object.keys(labels).map(key => '<button type="button" data-source-page="' + key + '">' + labels[key] + '</button>').join('') +
    '<a id="fullSourceLink" target="_blank" rel="noopener noreferrer">Open externally ↗</a></nav>' +
    '<p id="sourceReaderNote"></p><p id="fullSourceStatus" role="status">Loading source…</p><img id="fullSourceImage" alt="" hidden /></div>');
  $('sourceReaderNote').textContent = $('sourceNote').textContent;
  const select = (key) => {
    loadSourceImage('fullSourceImage', 'fullSourceStatus', e.urls[key], labels[key]);
    $('fullSourceLink').href = e.urls[key];
    for (const tab of $('body').querySelectorAll('[data-source-page]'))
      tab.setAttribute('aria-pressed', String(tab.dataset.sourcePage === key));
    $('body').scrollTop = 0;
  };
  for (const tab of $('body').querySelectorAll('[data-source-page]'))
    tab.onclick = () => select(tab.dataset.sourcePage);
  select(initial);
};
function dismiss(resume = true) {
  $('panel').close();
  if (resume && modalResume && !mode) start();
  modalResume = false;
}
$('panel').oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
$('close').onclick = () => dismiss();
$('panel').onclick = (e) => {
  if (e.target === $('panel')) dismiss();
};
function contents(unit = null, n = null, book = 0) {
  if (n > 0 && n < 34) return detail(n);
  const title = unit !== null ? 'Unit ' + (unit + 1) : book ? scopes[book] : 'All 33 lessons';
  const sections = units
    .map(([a, b, name], i) => {
      if ((unit !== null && unit !== i) || (book && bookOf(a) !== book)) return '';
      const rows = chapters
        .slice(a - 1, b)
        .map(({ n }) => {
          const count = curriculum[n - 1].sessions.length;
          const hits = Array.from(stars).filter((s) => s.startsWith(n + '-')).length;
          return `<button data-n="${n}"><b>${n}</b><span><small>Book ${bookOf(n)} · ${count} sessions · ${fmt(offset(first[n] + 5 + count * 2) - offset(first[n]))}</small>${escape(curriculum[n - 1].title)}</span><strong>★ ${hits}/${count}</strong></button>`;
        })
        .join('');
      return `<section class="unitGroup u${i}" data-group="${i}">
      <button class="concept" data-overview="${i}"><b>${icon('play')}</b><span><small>Unit ${i + 1} · Concept overview · ${fmt(offset(first[a]) - offset(overviewAt[i]))}</small>${name}</span></button>
      ${rows}</section>`;
    })
    .join('');
  panel(
    title,
    `<div class="tools">${scopes.map((s, i) => `<button data-book="${i}" aria-pressed="${unit === null && book === i}">${s}</button>`).join('')}</div>
    <input id="search" type="search" aria-label="Find a unit or lesson" placeholder="Find a unit, lesson or number">
    <div class="rows">${sections}</div><p id="none" hidden>No matching units or lessons</p>`,
  );
  const body = $('body');
  body
    .querySelectorAll('[data-book]')
    .forEach((b) => (b.onclick = () => contents(null, null, +b.dataset.book)));
  body.querySelectorAll('[data-overview]').forEach(
    (b) =>
      (b.onclick = () => {
        dismiss(false);
        if (book) scope = book;
        go(overviewAt[+b.dataset.overview], 0, true);
      }),
  );
  body.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => detail(+b.dataset.n)));
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  $('search').oninput = (e) => {
    const q = norm(e.target.value);
    let found = false;
    for (const section of body.querySelectorAll('[data-group]')) {
      const i = +section.dataset.group;
      const groupMatch =
        norm('Unit ' + (i + 1) + ' ' + units[i][2] + ' concept overview').includes(q) &&
        !/^\d+$/.test(q);
      let matched = groupMatch;
      for (const row of section.querySelectorAll('[data-n]')) {
        const n = row.dataset.n;
        row.hidden = !(
          groupMatch ||
          n.startsWith(q) ||
          (norm('Lesson ' + n + ' ' + curriculum[n - 1].title).includes(q) && !/^\d+$/.test(q)) ||
          norm(curriculum[n - 1].title).includes(q)
        );
        if (!row.hidden) matched = true;
      }
      section.hidden = !matched;
      if (matched) found = true;
    }
    $('none').hidden = found;
  };
}
function detail(n) {
  const source = curriculum[n - 1];
  const unit = units.findIndex(([a, b]) => n >= a && n <= b);
  panel(
    'Lesson ' + n,
    `<button id="all">‹ All lessons</button><button data-go="${overviewAt[unit]}">${icon('play')} Unit ${unit + 1} overview</button><h3>${escape(source.title)}</h3>
 <div class="tools"><button data-go="${first[n]}" class="go">${icon('play')} Play from start</button><button data-go="${first[n] + 4}">Worked example</button><button id="refs">Books</button></div>
 ${source.sessions
   .map(([a, b, phase, title], j) => {
     const id = n + '-' + (j + 1),
       i = sessionsAt[id];
     return `<article><small>Session ${j + 1} · ${phase} · pp. ${a}-${b} ${stars.has(id) ? '★' : ''}</small><h3>${escape(title)}</h3><div class="tools"><button data-go="${i}">${icon('play')} Book problem</button><button data-go="${i + 1}">${escape(frames[i + 1].title)}</button><button data-puzzle="${i + 1}">Puzzle</button></div></article>`;
   })
   .join('')}`,
  );
  $('all').onclick = () => contents();
  $('refs').onclick = () => references(n);
  $('body')
    .querySelectorAll('[data-go],[data-puzzle]')
    .forEach(
      (b) =>
        (b.onclick = () => {
          dismiss(false);
          go(+(b.dataset.go ?? b.dataset.puzzle), 0, !!b.dataset.go);
          if (b.dataset.puzzle) quiz();
        }),
    );
}
$('list').onclick = () => contents();
$('stars').onclick = () => contents();
$('pages').onclick = () =>
  references(
    frame().n,
    frame().source?.[0] ??
      (frame().k === 4
        ? curriculum[frame().n - 1].sessions[labs[frame().n - 1][0] - 1][0]
        : undefined),
  );
function references(n, page) {
  const { volume: v, pages } = books[n - 1];
  panel(
    'Lesson ' + n + ' · Book ' + v,
    `<button id="lessonIndex">‹ Sessions</button><h3>${escape(curriculum[n - 1].title)}</h3><label for="spread">Choose a spread</label><select id="spread">${pages.map(([s, t], i) => `<option value="${i}" ${s === page ? 'selected' : ''}>Student ${s}-${s + 1} · Teacher ${t}-${t + 1}</option>`).join('')}</select><div id="sources"></div>`,
  );
  $('lessonIndex').onclick = () => detail(n);
  const show = () => {
    const [s, t] = pages[+$('spread').value],
      session = curriculum[n - 1].sessions.find(([a, b]) => s >= a && s <= b);
    $('sources').innerHTML =
      (session
        ? `<article><small>${session[2]} · ${session[3]}</small><h3>${escape(session[4][0])}</h3><details><summary>Hint</summary>${escape(session[4][1])}</details><details><summary>Explain</summary>${escape(session[4][2])}</details></article>`
        : '') +
      [
        ['Student Worktext', v === 1 ? 336581625 : 336471940, s, v === 1 ? 12 : -454],
        ['Teacher Guide', v === 1 ? 336223898 : 336020956, t, 0],
      ]
        .map(
          ([name, id, start, shift]) =>
            `<h3>${name}</h3><div class="tools">${[0, 1].map((i) => `<a target="_blank" rel="noopener" href="https://online.flippingbook.com/view/${id}/${start + shift + i}/">Page ${start + i}${icon('external')}</a>`).join('')}</div>`,
        )
        .join('') +
      '<p>Student numbers are printed pages. Teacher numbers are reader pages.</p>';
  };
  show();
  $('spread').onchange = show;
}
function appearance() {
  const light = document.documentElement.dataset.tourTheme === 'light';
  document.documentElement.toggleAttribute(
    'data-custom',
    SJPortalAppearance.get().family !== 'system',
  );
  control('theme', light ? 'moon' : 'sun', light ? 'Dark mode' : 'Light mode');
}
$('theme').onclick = () =>
  SJPortalAppearance.save({
    ...SJPortalAppearance.get(),
    theme: document.documentElement.dataset.tourTheme === 'light' ? 'dark' : 'light',
  });
SJCaptionSettings.mount({ toolbar: '.headerActions', caption: '#oneLine' });
SJPlayerPreferences.mount({
  toolbar: '.headerActions',
  managedTypography: true,
  transport: '.vControls',
  volume: {
    available: true,
    apply: (v) => {
      audio.volume = v;
      audio.muted = v === 0;
    },
  },
});
SJPortalAppearance.subscribe(appearance);
appearance();
document.addEventListener('keydown', (e) => {
  if (
    $('panel').open ||
    pos < 0 ||
    e.altKey ||
    e.metaKey ||
    e.ctrlKey ||
    e.target.matches('input,select,textarea')
  )
    return;
  if (e.key === ' ' && e.target.closest('button,a')) return;
  const fn = {
    ' ': toggle,
    c: () => $('cc').click(),
    f: () => $('full').click(),
    Escape: () => {
      if (document.body.classList.contains('zoom')) $('zoom').click();
      else if (mode) back();
    },
  }[e.key];
  if (fn) {
    e.preventDefault();
    fn();
  }
});
installTimelineArrowSeek({active:()=>!$('panel').open&&pos>=0&&!mode,transport:'.vControls,.headerActions,#full',seek:delta=>{const target=Math.max(offset(begin()),Math.min(offset(end()),offset(pos)+elapsed+delta)),i=Math.min(end()-1,frames.findLastIndex(f=>f.at<=target));go(i,target-offset(i),playing&&target<offset(end())-.05);}});
window.addEventListener('pagehide', stop);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) stop();
});
function fromLink() {
  const slug = location.hash.slice(1).replace(/^(lesson-\d+)$/, '$1-1'),
    alias = {
      'map-1': 'unit-1',
      'map-2': 'unit-2',
      'map-3': 'unit-3',
      'map-5': 'unit-4',
      'map-6': 'unit-5',
      'map-7': 'unit-6',
    },
    initial = frames.findIndex((f) => f.slug === (alias[slug] || slug));
  if (initial >= 0) go(initial, 0, false);
  else welcome();
}
window.addEventListener('hashchange', fromLink);
fromLink();
