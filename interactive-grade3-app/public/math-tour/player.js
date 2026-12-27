import { labs, model } from './explore.js';
import { curriculum } from './curriculum.js';
import { worlds, chapters } from './course.js';
import { draw } from './art.js';
import { books } from './books.js';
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
function notice(msg) {
  $('toast').hidden = false;
  $('toast').textContent = msg;
  clearTimeout(toastTO);
  toastTO = setTimeout(() => ($('toast').hidden = true), 3800);
}
import { mountMap } from './map.js';
import { tracks } from './tracks.js';
const frames = [],
  starts = [],
  topics = [];
let duration = 0;
function add(file, index, slug, w, c, k) {
  const cue = tracks[file][index];
  frames.push({ ...cue, at: duration, file, slug, w, c, k });
  duration += cue.dur;
}
add('overview', 0, 'voyage', -1);
for (const c of chapters) {
  if (worlds[c.world][1] === c.n) {
    topics.push(frames.length);
    add('overview', c.world + 1, 'map-' + (c.world + 1), c.world);
  }
  starts[c.n] = frames.length;
  for (let k = 0; k < 5; k++)
    add(
      'lesson-' + String(c.n).padStart(2, '0'),
      k,
      'lesson-' + c.n + '-' + (k + 1),
      c.world,
      c,
      k,
    );
}
starts[34] = frames.length;
add('closing', 0, 'finish', -1);
const last = frames.length - 1,
  first = (n) => starts[n];
function fromHash() {
  const slug = location.hash.slice(1).replace(/^(lesson-\d+)$/, '$1-1');
  return Math.max(
    0,
    frames.findIndex((f) => f.slug === slug),
  );
}
// Some examples use a practice spread later in the same session.
function sourcePage(n, example) {
  if (!example) return books[n - 1].opening;
  return { 14: 317, 19: 435 }[n] ?? curriculum[n - 1].sessions[labs[n - 1][0] - 1][0];
}
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
let pos = 0,
  elapsed = 0,
  speed = 1,
  mode = '',
  wasPlaying = false,
  running = false,
  toastTO,
  voice = false,
  volume = 1;
let resume = Math.min(33, Math.max(1, +get('lastLesson', 1) || 1)),
  done = new Set(get('done', []));
const map = mountMap(
  $('atlas'),
  () => jump(0),
  (i) => jump(topics[i]),
  (n) => jump(first(n)),
);
const fmt = (sec) => Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
$('seek').max = duration;
$('sectorLine').innerHTML = worlds
  .map(
    ([name, , col], i) =>
      '<button style="--sc:' + col + '" data-world="' + i + '"><i></i>' + name + '</button>',
  )
  .join('');
let lastMap = -1,
  animations = [],
  part = -1,
  value = -1;
function progress(force = false, redraw = true) {
  const f = frames[pos],
    { c, k, parts } = f;
  const i = parts.findLastIndex((p) => elapsed >= p[0]);
  if (i !== part) {
    part = i;
    $('oneLine').textContent = parts[i][1];
    SJCaptionSettings.refresh();
  }
  if (k === 4) {
    const next = parts[i][2],
      prev = i ? parts[i - 1][2] : next;
    const span = Math.min(1.8, ((parts[i + 1]?.[0] ?? f.dur) - parts[i][0]) * 0.62);
    const v = reduced.matches
      ? next
      : Math.round(prev + (next - prev) * Math.min(1, (elapsed - parts[i][0]) / span));
    if (value !== v) {
      value = v;
      const result = model(c.n, v);
      const graphic = $('board').querySelector('svg');
      graphic.innerHTML = result.pic;
      if ([4, 6, 7, 9, 10, 11, 12, 14, 15, 17].includes(c.n)) {
        const b = graphic.getBBox();
        graphic.setAttribute('viewBox', [b.x - 14, b.y - 9, b.width + 28, b.height + 18].join(' '));
      }
      if (c.n === 14 && v === 0 && i < 2) {
        // Two tiles share a strip until the child sees them separated.
        graphic.innerHTML +=
          '<rect x="151" y="62" width="46" height="46" rx="3" fill="#2283da"/><rect x="178" y="62" width="46" height="46" rx="3" fill="#ffb544" opacity=".85"/><rect x="178" y="62" width="19" height="46" fill="#ed3145"/>';
        result.eq = 'Overlap counts the red strip twice';
        result.why = 'Slide the tiles apart so each part is covered once.';
      }
      $('board').querySelector('.equation').textContent = result.eq;
      $('board').setAttribute('aria-label', result.eq + '. ' + result.why);
    }
  }
  const now = f.at + elapsed;
  if (force || (redraw && performance.now() - lastMap > (c ? 110 : 55))) {
    if (!reduced.matches || force)
      map(c ? -1 : f.w, c ? now + 3 : elapsed, reduced.matches, c ? f.w : -1);
    lastMap = performance.now();
  }
  for (const a of animations)
    if (a.currentTime < a.effect.getComputedTiming().endTime || elapsed * 1000 < a.currentTime)
      a.currentTime = elapsed * 1000;
  $('seek').value = now;
  $('seek').style.setProperty('--percent', (100 * now) / duration + '%');
  const time = fmt(now) + ' / ' + fmt(duration);
  if ($('vTime').textContent !== time) {
    $('vTime').textContent = time;
    $('seek').setAttribute('aria-valuetext', time);
  }
}
function paint() {
  const { w, c, k, slug } = frames[pos],
    example = k === 4;
  part = value = -1;
  const end = pos === last;
  $('view').classList.toggle('lesson', !!c);
  $('overline').textContent = c
    ? 'Lesson ' + c.n + ' of 33  ·  ' + worlds[w][0] + (example ? '  ·  Worked example' : '')
    : w < 0
      ? 'Grade 3  ·  33 lessons'
      : 'Topic ' + (w + 1) + ' of 7';
  $('title').textContent = c
    ? example
      ? labs[c.n - 1][1]
      : c.title
    : end
      ? 'How the ideas connect'
      : w < 0
        ? 'Grade 3 Math'
        : worlds[w][0];
  $('view').style.setProperty('--topic', worlds[w]?.[2] || 'var(--water)');
  $('board').hidden = !c;
  $('sourceRow').hidden = !c;
  if (c) {
    const [student, teacher] = books[c.n - 1].pages.find(([s]) => s === sourcePage(c.n, example));
    $('source').textContent = 'Student ' + student + ' · Teacher ' + teacher;
  }
  if (!c) zoom(false);
  $('actions').innerHTML = '';
  $('board').replaceChildren();
  const act = c ? (example ? 'examples' : 'lessons') : 'overview';
  for (const el of document.querySelectorAll('.movieActs button')) {
    el.classList.toggle('on', el.id === act);
    el.setAttribute('aria-pressed', el.id === act);
  }
  for (const [i, btn] of [...$('sectorLine').children].entries()) {
    btn.classList.toggle('on', i === w);
    btn.setAttribute('aria-pressed', i === w);
    if (i === w) btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  if (c) {
    resume = c.n;
    save('lastLesson', resume);
    $('board').innerHTML =
      (example ? '<svg viewBox="0 0 540 222" class="diagram example"></svg>' : draw(c.n, k)) +
      '<div class="equation"></div>';
    if (!example) {
      $('board').querySelector('.equation').textContent = c.labels[k];
      $('board').setAttribute('aria-label', c.labels[k] + '. ' + c.lines[k]);
    }
    $('actions').innerHTML =
      '<div class="steps" role="group" aria-label="Lesson steps">' +
      [1, 2, 3, 4, 5]
        .map(
          (v, i) =>
            '<button aria-label="' +
            (i === 4 ? 'Worked example' : 'Step ' + v) +
            '" data-pos="' +
            (first(c.n) + i) +
            '" aria-pressed="' +
            (k === i) +
            '">' +
            v +
            '</button>',
        )
        .join('') +
      '</div><button class="secondary" data-act="explore">Explore</button><button class="secondary" data-act="quiz">' +
      (done.has(c.n) ? icon('check') : '') +
      'Try it</button>';
  } else {
    $('actions').innerHTML = end
      ? '<button data-pos="0" class="secondary">Replay tour</button>'
      : w < 0
        ? '<button class="secondary" data-pos="' +
          first(resume) +
          '">' +
          (resume > 1 ? 'Resume lesson ' + resume : 'Start lesson 1') +
          '</button>'
        : '<button class="secondary" data-pos="' +
          first(worlds[w][1]) +
          '">Start lesson ' +
          worlds[w][1] +
          '</button>';
  }
  if (!reduced.matches && c) {
    const targets = $('board').querySelectorAll('.pop,.rise,.grow,.share,.trace,.rotateArray');
    const beat = frames[pos].parts;
    const delay = (el, time) => {
      el.style.animationDelay = time + 's';
    };
    if (c.n === 14 && k === 1)
      targets.forEach((el, i) => delay(el, i ? beat[1][0] + (i - 1) * 0.45 : 0));
    if (c.n === 14 && k === 2) targets.forEach((el, i) => delay(el, i < 3 ? -0.6 : (i - 3) * 0.35));
    if (c.n === 19 && k === 1) {
      targets.forEach((el) => delay(el, -0.6));
      const scores = [...$('board').querySelectorAll('text')].filter((t) =>
        /^\d+$/.test(t.textContent),
      );
      scores.forEach((el, i) => {
        el.classList.add('pop');
        delay(el, beat[2][0] + i * 0.43);
      });
    }
  }
  animations = $('board').getAnimations({ subtree: true });
  for (const a of animations) a.pause();
  $('prev').disabled = !pos;
  $('next').disabled = end;
  if (location.hash !== '#' + slug) history.replaceState(null, '', '#' + slug);
  progress(true);
}
// A single clock drives the graph, model, captions and timeline, including after seeking.
const cache = new Map();
let context,
  gain,
  source,
  epoch = 0,
  base = 0,
  stamp = 0,
  raf,
  backup,
  waiting = false;
function enableAudio() {
  if (!context) {
    context = new AudioContext();
    gain = context.createGain();
    gain.gain.value = volume;
    gain.connect(context.destination);
  }
  return context.resume();
}
function recording(file) {
  return fetch('audio/' + file + '.mp3').then((r) => {
    if (!r.ok) throw Error(r.status);
    return r.arrayBuffer();
  });
}
// Warm the opening recording before the first gesture. Decoding and playback
// still use the audio context activated by the listener.
const openingFile = frames[fromHash()].file;
let openingBytes = recording(openingFile).catch(() => null);
function bufferFor(file) {
  if (!cache.has(file)) {
    if (cache.size >= 3) cache.delete(cache.keys().next().value);
    const pending =
      file === openingFile && openingBytes
        ? openingBytes.then((b) => b || recording(file))
        : recording(file);
    if (file === openingFile) openingBytes = null;
    const req = pending.then((bytes) => context.decodeAudioData(bytes));
    cache.set(file, req);
    req.catch(() => cache.delete(file));
  }
  return cache.get(file);
}
function playerUI() {
  control('play', running ? 'pause' : 'play', running ? 'Pause' : 'Play');
  control(
    'voice',
    voice && volume ? 'volume' : 'mute',
    voice && volume ? 'Turn narration off' : 'Listen to narration',
    voice && volume ? (waiting ? 'Loading' : 'Voice on') : 'Listen',
  );
  $('voice').setAttribute('aria-pressed', !!(voice && volume));
  $('play').setAttribute('aria-busy', waiting);
  $('speed').textContent = speed + '×';
}
function clock() {
  return source ? context.currentTime : performance.now() / 1000;
}
function updateTime() {
  if (running && !waiting)
    elapsed = Math.min(frames[pos].dur, base + Math.max(0, clock() - stamp) * speed);
}
function stop() {
  updateTime();
  running = waiting = false;
  epoch++;
  cancelAnimationFrame(raf);
  clearTimeout(backup);
  if (source) {
    source.stop();
    source.disconnect();
    source = null;
  }
  playerUI();
}
// Keep the cue aligned to audio even when a device throttles animation frames.
function syncAudio() {
  if (!running || !source || waiting) return;
  updateTime();
  if (elapsed >= frames[pos].dur - 0.001) {
    cancelAnimationFrame(raf);
    tick();
    return;
  }
  progress(false, false);
  backup = setTimeout(syncAudio, 55);
}
function tick() {
  if (!running) return;
  updateTime();
  progress();
  if (elapsed >= frames[pos].dur - 0.001) {
    if (pos < last) go(pos + 1, true);
    else stop();
  } else raf = requestAnimationFrame(tick);
}
async function play() {
  if (running) return;
  if (elapsed >= frames[pos].dur - 0.01) return go(pos === last ? 0 : pos + 1, true);
  const id = ++epoch,
    f = frames[pos];
  running = true;
  waiting = true;
  playerUI();
  if (voice) {
    try {
      const [, b] = await Promise.all([enableAudio(), bufferFor(f.file)]);
      if (id !== epoch) return;
      const length = f.dur - elapsed;
      const node = context.createBufferSource();
      node.buffer =
        speed === 1 ? b : ClearSpeechTempo.render(context, b, f.start + elapsed, length, speed);
      node.connect(gain);
      source = node;
      stamp = context.currentTime;
      if (speed === 1) node.start(stamp, f.start + elapsed, length);
      else node.start(stamp);
      if (frames[pos + 1]?.file && frames[pos + 1].file !== f.file)
        bufferFor(frames[pos + 1].file).catch(() => {});
    } catch (e) {
      if (id !== epoch) return;
      stop();
      voice = false;
      playerUI();
      notice('Audio could not load. Select Listen to retry.');
      return;
    }
  } else stamp = clock();
  base = elapsed;
  waiting = false;
  playerUI();
  if (source) backup = setTimeout(syncAudio, 55);
  tick();
}
function go(to, auto = running, offset = 0) {
  stop();
  pos = Math.max(0, Math.min(last, to));
  elapsed = Math.max(0, Math.min(frames[pos].dur, offset));
  paint();
  if (auto) play();
}
function toggle() {
  if (running) stop();
  else play();
}
function overlay(title, modeName, content) {
  if (!$('panel').open) {
    wasPlaying = running;
    stop();
    $('panel').showModal();
  }
  mode = modeName;
  $('panelTitle').textContent = title;
  $('body').innerHTML = content;
  $('panel').scrollTop = 0;
  $('close').focus({ preventScroll: true });
}
function dismiss(resumeIt = true) {
  $('panel').close();
  mode = '';
  document.body.classList.remove('paused');
  if (resumeIt && wasPlaying) play();
  wasPlaying = false;
}
function jump(p, auto = true) {
  if (mode) dismiss(false);
  go(p, auto);
}
function explore() {
  const c = frames[pos].c;
  if (!c) return;
  const [session, title, description, max, initial] = labs[c.n - 1];
  const a = sourcePage(c.n, true),
    z = a + 1;
  overlay(
    'Lesson ' + c.n + ' · Explore',
    'lab',
    `
 <h3 class="labTitle">${title}</h3>
 <div class="labPaper"><svg viewBox="0 0 540 222" role="img" id="experiment"></svg>
 <output id="result" for="handle" aria-live="polite"></output></div>
 <label for="handle">${description}</label>
 <div class="drag"><button id="minus" aria-label="One step back">−</button>
 <input type="range" min="0" max="${max}" step="1" value="${initial}" id="handle">
 <button id="plus" aria-label="One step forward">+</button></div>
 <p id="insight"></p>
 <div class="pair"><button id="ref">Worktext pp. ${a}-${z}</button><button id="back">Back to tour</button></div>`,
  );
  const rail = $('handle'),
    svg = $('experiment');
  const update = () => {
    const k = +rail.value,
      { pic, eq, why } = model(c.n, k);
    svg.innerHTML = pic;
    svg.setAttribute('aria-label', eq + '. ' + why);
    $('result').textContent = eq;
    $('insight').textContent = why;
    rail.setAttribute('aria-valuetext', eq);
    $('minus').disabled = k === 0;
    $('plus').disabled = k === max;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      svg.animate([{ opacity: 0.78 }, { opacity: 1 }], { duration: 155 });
  };
  rail.oninput = update;
  $('minus').onclick = () => {
    rail.stepDown();
    update();
  };
  $('plus').onclick = () => {
    rail.stepUp();
    update();
  };
  $('ref').onclick = () => references(c.n, a);
  $('back').onclick = () => dismiss();
  update();
}
function filterLessons() {
  const rows = [...$('body').querySelectorAll('button.row')];
  const field = $('searchLesson');
  field.oninput = () => {
    const query = field.value
      .trim()
      .toLowerCase()
      .replace(/^lesson\s+/, '');
    rows.forEach((row, i) => {
      const c = chapters[i],
        entry = curriculum[i];
      row.hidden = /^\d+$/.test(query)
        ? Number(query) !== i + 1
        : ![
            entry.title,
            c.title,
            worlds[c.world][0],
            ...entry.sessions.map((s) => s[3]),
            ...c.lines,
            labs[i][1],
          ]
            .join(' ')
            .toLowerCase()
            .includes(query);
    });
    [...$('body').querySelectorAll('h3')].forEach(
      (h, i) => (h.hidden = !rows.some((r, j) => chapters[j].world === i && !r.hidden)),
    );
    $('empty').hidden = rows.some((r) => !r.hidden);
  };
  field.onkeydown = (e) => {
    if (e.key === 'Enter') rows.find((r) => !r.hidden)?.click();
  };
}

function directory(book = false) {
  let chapter = frames[pos].c;
  overlay(
    book ? 'i-Ready books' : 'Choose a lesson',
    book ? 'index' : 'list',
    '<input type="search" id="searchLesson" placeholder="Search by topic or lesson number" aria-label="Search lessons"><p id="empty" hidden>No matches. Try a topic like area or a number from 1 to 33.</p>' +
      (book
        ? '<p>Choose a lesson to see its original Student Worktext and Teacher Guide pages.</p>'
        : '<button class="secondary" data-pos="0">' +
          icon('map') +
          ' See the whole journey</button>') +
      worlds
        .map(
          ([name, start, color], i) =>
            `<h3><span style="color:${color}">●</span> ${name}</h3>` +
            chapters
              .filter((c) => c.world === i)
              .map(
                (c) =>
                  `<button class="row ${chapter === c ? 'current' : ''}" ${book ? 'data-book="' + c.n + '"' : 'data-pos="' + first(c.n) + '"'}><b>${String(c.n).padStart(2, '0')}</b><span>${c.title}<small class="official">${curriculum[c.n - 1].title}</small></span>${!book && done.has(c.n) ? icon('check') : ''}</button>`,
              )
              .join(''),
        )
        .join(''),
  );
  filterLessons();
  if (chapter) $('body').querySelector('.current')?.scrollIntoView({ block: 'center' });
}
function references(n, page) {
  const b = books[n - 1],
    v = b.volume;
  const base =
    '/ruchika/grade3/iready-interactive' + (v === 2 ? '/volumes/2' : '') + '/lessons/' + n;
  overlay(
    'Lesson ' + n + ' books',
    'sources',
    `<span class="eyebrow">i-Ready Classroom Mathematics · Volume ${v}</span><h3>${chapters[n - 1].title}</h3><p>The lesson starts on student page ${b.opening}. Choose a spread to see its matching Teacher Guide pages and the session activity.</p><label for="spread">Book pages by session</label><select id="spread">${b.pages.map(([s, t], i) => `<option value="${i}" ${s === (page || b.opening) ? 'selected' : ''}>${curriculum[n - 1].sessions.some(([a, z]) => s >= a && s <= z) ? 'S' + (curriculum[n - 1].sessions.findIndex(([a, z]) => s >= a && s <= z) + 1) : 'Intro'} · Student ${s}-${s + 1} · Teacher ${t}-${t + 1}</option>`).join('')}</select><p id="sessionName"></p><div id="pages"></div><section id="guide"></section><p>Student pages use printed numbers. Teacher pages use the online reader numbers.</p><div class="pair"><a href="${base}" target="_blank" rel="noopener">Open lesson ${icon('external')}</a><button data-act="index">All books</button></div>`,
  );
  const links = () => {
    const [s, t] = b.pages[+$('spread').value];
    const session = curriculum[n - 1].sessions.find(([a, z]) => s >= a && s <= z);
    $('sessionName').textContent = session
      ? session[2] + ' · ' + session[3]
      : curriculum[n - 1].title;
    const guide = $('guide');
    guide.replaceChildren();
    if (session) {
      const [prompt, hint, reason] = session[4];
      const heading = document.createElement('h3'),
        question = document.createElement('p');
      heading.textContent = 'Session activity';
      question.textContent = prompt;
      guide.append(heading, question);
      for (const [label, copy] of [
        ['Hint', hint],
        ['Explain the reasoning', reason],
      ]) {
        const details = document.createElement('details'),
          summary = document.createElement('summary'),
          body = document.createElement('p');
        summary.textContent = label;
        body.textContent = copy;
        details.append(summary, body);
        guide.append(details);
      }
    }
    $('pages').innerHTML = [
      ['Student Worktext', v === 1 ? 336581625 : 336471940, s, v === 1 ? 12 : -454],
      ['Teacher Guide', v === 1 ? 336223898 : 336020956, t, 0],
    ]
      .map(
        ([name, id, start, offset]) =>
          `<h3>${name}</h3><div class="pair">${[0, 1].map((i) => `<a target="_blank" rel="noopener" href="https://online.flippingbook.com/view/${id}/${start + offset + i}/">Page ${start + i}${icon('external')}</a>`).join('')}</div>`,
      )
      .join('');
  };
  links();
  $('spread').onchange = links;
}
function quiz() {
  let c = frames[pos].c;
  if (!c) return;
  overlay(
    'Try it',
    'quiz',
    `<span class="eyebrow">${c.title}</span><h3 class="question">${c.q}</h3><div class="choices">${c.opts.map((v, i) => `<button data-option="${i}">${v.replaceAll('<', '&lt;')}</button>`).join('')}</div><p id="feedback" role="status">Take your time. You can watch the model again.</p><button class="secondary" data-pos="${first(c.n)}">${icon('replay')} Watch again</button>`,
  );
  $('body')
    .querySelectorAll('[data-option]')
    .forEach(
      (b, i) =>
        (b.onclick = () => {
          if (i !== c.index) {
            b.className = 'wrong';
            $('feedback').textContent = 'Try again. ' + c.hint;
            return;
          }
          b.className = 'correct';
          done.add(c.n);
          save('done', [...done]);
          $('body')
            .querySelectorAll('[data-option]')
            .forEach((t) => {
              t.disabled = true;
              t.style.opacity = t === b ? 1 : 0.6;
            });
          $('feedback').textContent = 'You got it! ' + c.hint;
          const finish = c.n === 33;
          $('body').querySelector('[data-pos]').outerHTML =
            `<button class="primary" data-pos="${first(c.n + 1)}">${finish ? 'Finish tour' : 'Next lesson'}</button>`;
          $('actions').querySelector('[data-act="quiz"]').innerHTML = icon('check') + 'Try it';
        }),
    );
}
const openBooks = () =>
  frames[pos].c
    ? references(frames[pos].c.n, sourcePage(frames[pos].c.n, frames[pos].k === 4))
    : directory(true);
$('map').onclick = () => go(0, false);
$('list').onclick = () => directory();
$('books').onclick = openBooks;
$('panel').oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
$('close').onclick = () => dismiss();
$('panel').onclick = (e) => {
  if (e.target === $('panel')) {
    let r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dismiss();
  }
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-world],[data-pos],[data-act],[data-book]');
  if (!b) return;
  const d = b.dataset;
  if (d.world !== undefined) return jump(topics[+d.world]);
  if (d.pos !== undefined) return jump(+d.pos, !!mode || !frames[pos].c || running);
  if (d.book) return references(+d.book);
  ({
    books: openBooks,
    index: () => directory(true),
    jump: () => jump(first(1)),
    start: play,
    quiz,
    explore,
  })[d.act]?.();
});
$('screen').onclick = async () => {
  try {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen();
  } catch {
    notice('Full screen is unavailable in this browser.');
  }
};
if (!document.fullscreenEnabled) $('screen').hidden = true;
document.onfullscreenchange = () =>
  control(
    'screen',
    document.fullscreenElement ? 'exit' : 'full',
    document.fullscreenElement ? 'Exit full screen' : 'Full screen',
  );
$('voice').onclick = () => {
  const on = !voice || !volume,
    active = running;
  stop();
  voice = on;
  if (voice && !volume) SJPlayerPreferences.setVolume(1);
  if (voice) {
    elapsed = frames[pos].parts[Math.max(0, part)][0];
    progress(true);
  }
  playerUI();
  if (voice || active) play();
};
$('play').onclick = toggle;
$('next').onclick = () => go(pos + 1);
$('prev').onclick = () => go(pos - 1);
$('again').onclick = () => go(pos, true);
$('worldBtn').onclick = $('overview').onclick = () => go(0, true);
$('lessons').onclick = () =>
  go(first(frames[pos].c?.n || worlds[frames[pos].w]?.[1] || resume), true);
$('examples').onclick = () =>
  go(first(frames[pos].c?.n || worlds[frames[pos].w]?.[1] || resume) + 4, true);
$('practice').onclick = () => {
  if (!frames[pos].c) go(first(worlds[frames[pos].w]?.[1] || resume), false);
  quiz();
};
const rates = [0.75, 1, 1.25, 1.5, 2, 3, 4];
$('speed').onclick = () => {
  const active = running;
  stop();
  speed = rates[(rates.indexOf(speed) + 1) % rates.length];
  playerUI();
  if (active) play();
};
function caption(on) {
  $('oneLine').hidden = !on;
  $('cc').setAttribute('aria-pressed', on);
  save('cc', on);
}
$('cc').onclick = () => caption($('oneLine').hidden);
caption(get('cc', true));
let dragging = false,
  restart = false;
$('seek').oninput = () => {
  const at = +$('seek').value;
  if (!dragging) {
    restart = running;
    dragging = true;
  }
  const target = Math.max(
    0,
    frames.findLastIndex((f) => f.at <= at),
  );
  go(target, false, at - frames[target].at);
};
$('seek').onchange = () => {
  dragging = false;
  if (restart) play();
  restart = false;
};
function zoom(on) {
  $('view').classList.toggle('enlarged', on);
  $('zoom').textContent = on ? 'Fit' : 'Enlarge';
  $('zoom').setAttribute('aria-pressed', on);
}
$('zoom').onclick = () => {
  zoom(!$('view').classList.contains('enlarged'));
  progress(true);
};
$('source').onclick = openBooks;
$('script').onclick = () => {
  const c = frames[pos].c;
  overlay('Lesson ' + c.n + ' transcript', 'transcript', '<div id="lines"></div>');
  for (let i = 0; i < 5; i++) {
    const p = first(c.n) + i,
      f = frames[p];
    for (const [offset, line] of f.parts) {
      const b = document.createElement('button');
      b.className = 'phrase';
      const t = document.createElement('time');
      t.textContent = fmt(f.at + offset);
      b.append(t, line);
      b.onclick = () => {
        dismiss(false);
        go(p, true, offset);
      };
      if (p === pos && offset === f.parts[part][0]) b.setAttribute('aria-current', 'true');
      $('lines').append(b);
    }
  }
  $('lines').querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
};
function appearance() {
  const light = document.documentElement.dataset.tourTheme === 'light';
  control('theme', light ? 'moon' : 'sun', light ? 'Dark mode' : 'Light mode');
  progress(true);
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
      volume = v;
      if (gain) gain.gain.setTargetAtTime(v, context.currentTime, 0.014);
      playerUI();
    },
  },
});
SJPortalAppearance.subscribe(appearance);
window.addEventListener('resize', () => progress(true));
document.addEventListener('keydown', (e) => {
  if (mode || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,select,textarea'))
    return;
  if (e.key === ' ' && e.target.closest('button,a')) return;
  const fn = {
    ' ': toggle,
    ArrowLeft: () => go(pos - 1),
    ArrowRight: () => go(pos + 1),
    c: () => $('cc').click(),
    f: () => $('screen').click(),
    m: () => $('voice').click(),
  }[e.key];
  if (fn) {
    e.preventDefault();
    fn();
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop();
});
window.onpagehide = stop;
window.onhashchange = () => jump(fromHash(), false);
go(fromHash(), !reduced.matches);
appearance();
