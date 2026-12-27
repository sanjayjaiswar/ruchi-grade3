import { worlds, chapters } from './course.js';
import { draw, galaxy, rocket } from './art.js';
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
$('logo').innerHTML = '<svg viewBox="-45 -45 90 90">' + rocket + '</svg>';
let seed = 6931;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
$('stars').innerHTML = Array.from({ length: 208 }, (_, i) => {
  let a = i < 15 ? 7 + 10 * rand() : 1 + 2.3 * rand();
  return `<i class="${i < 15 ? 'spark' : ''}" style="left:${rand() * 100}%;top:${rand() * 100}%;height:${a}px;width:${a}px;animation-delay:-${rand() * 6}s"></i>`;
}).join('');
const compact = matchMedia('(max-width:570px) and (orientation:portrait)');
const frames = [
  {
    line: 'How does counting lead to shapes, fractions and graphs? Follow the seven planets to see how the ideas fit together.',
    w: -1,
  },
  ...worlds.map((world, w) => ({ line: world[3], w })),
  ...chapters.flatMap((c) => c.lines.map((line, k) => ({ line, w: c.world, c, k }))),
  {
    w: -1,
    end: true,
    line: 'You made it around the math universe! Which idea would you like to see again? Pick a planet to revisit it.',
  },
];
const first = (n) => 8 + 4 * (n - 1);
const last = frames.length - 1;
let pos = 0,
  running = false,
  voice = true,
  cc = true,
  speed = 1,
  volume = 0.9,
  timeout,
  serial = 0,
  wasPlaying = false,
  toastTO,
  mode = '',
  resume = 0;
let done = new Set();
const synth = window.speechSynthesis;
const speakable = !!synth && !!window.SpeechSynthesisUtterance;
function fromHash() {
  const m = /^#lesson-(\d+)(?:-(\d))?$/.exec(location.hash);
  if (m && +m[1] >= 1 && +m[1] <= 33)
    return first(+m[1]) + Math.min(3, Math.max(0, (+m[2] || 1) - 1));
  if (/^#map-[1-7]$/.test(location.hash)) return +location.hash.slice(-1);
  return location.hash === '#finish' ? last : 0;
}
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
done = new Set(get('done', []));
resume = get('resume', 0);
voice = get('voice', true) && speakable;
volume = get('volume', 0.9);
$('volume').value = volume * 100;
function theme(light) {
  document.documentElement.classList.toggle('light', light);
  control('theme', light ? 'moon' : 'sun', light ? 'Dark mode' : 'Light mode');
  save('light', light);
}
theme(get('light', false));
$('theme').onclick = () => theme(!document.documentElement.classList.contains('light'));
function notice(msg) {
  $('toast').hidden = false;
  $('toast').textContent = msg;
  clearTimeout(toastTO);
  toastTO = setTimeout(() => ($('toast').hidden = true), 3800);
}
function cancel() {
  serial++;
  clearTimeout(timeout);
  if (speakable) synth.cancel();
}
function playerUI() {
  control('play', running ? 'pause' : 'play', running ? 'Pause' : 'Play');
  control(
    'voice',
    voice ? 'volume' : 'mute',
    voice ? 'Turn narration off' : 'Turn narration on',
    'Voice',
  );
  $('voice').setAttribute('aria-pressed', voice);
  $('cc').setAttribute('aria-pressed', cc);
  $('caption').style.visibility = cc || !voice ? 'visible' : 'hidden';
  $('prev').disabled = !pos;
  $('next').disabled = pos === last;
  $('speed').textContent = speed + '×';
  $('speed').title = 'Speed ' + speed + '×';
  $('cc').title = 'Show or hide captions';
  if (!frames[pos].c) {
    $('actions').innerHTML =
      (running
        ? `<button class="secondary" data-act="jump">Start lessons</button>`
        : `<button class="primary" data-act="start">${icon('play')}${pos === 0 ? 'Start tour' : pos === last ? 'Play again' : 'Continue tour'}</button>`) +
      (pos === 0 && resume >= 8 && resume < last
        ? `<button class="secondary" data-pos="${resume}">Resume L${frames[resume].c.n}</button>`
        : '');
  }
}
function stop(freeze = true) {
  cancel();
  running = false;
  document.body.classList.toggle('paused', freeze);
  playerUI();
}
function play() {
  cancel();
  if (pos === last) {
    go(0, false);
  }
  running = true;
  document.body.classList.remove('paused');
  playerUI();
  const token = serial,
    phrase = frames[pos].line;
  function next() {
    if (serial === token && running) go(pos + 1, true);
  }
  const dwell = Math.max(4200, 1250 + phrase.split(/\s+/).length * 430) / speed;
  function silent() {
    timeout = setTimeout(next, dwell);
  }
  if (!voice || !speakable || volume === 0) return silent();
  let said = false;
  function fallback() {
    if (token !== serial || !running || said) return;
    said = true;
    clearTimeout(timeout);
    cc = true;
    voice = false;
    playerUI();
    notice('No voice available here. Captions will guide the tour.');
    silent();
  }
  try {
    const u = new SpeechSynthesisUtterance(phrase);
    u.lang = 'en-US';
    u.rate = 0.94 * speed;
    u.volume = volume;
    const en = synth.getVoices().filter((v) => /^en[-_]US/i.test(v.lang));
    const chosen =
      en.find((v) => /Samantha|Google US English|Aria|Jenny|Ava|Zira/i.test(v.name)) ||
      en.find((v) => v.default) ||
      en[0];
    if (chosen) u.voice = chosen;
    u.onstart = () => {
      if (token !== serial || said) return;
      clearTimeout(timeout);
      timeout = setTimeout(fallback, dwell * 2 + 6000);
    };
    u.onend = () => {
      if (token !== serial || said) return;
      said = true;
      clearTimeout(timeout);
      timeout = setTimeout(next, 1150 / speed);
    };
    u.onerror = fallback;
    timeout = setTimeout(fallback, 4200);
    synth.speak(u);
  } catch {
    fallback();
  }
}
function paint() {
  const { line, w, c, k, end } = frames[pos];
  const color = worlds[w]?.[2] || '#84e9da';
  document.body.classList.toggle('inLesson', !!c);
  document.documentElement.style.setProperty('--accent', color);
  $('title').textContent = c
    ? c.title
    : end
      ? 'All the way around!'
      : w < 0
        ? 'Your math universe'
        : worlds[w][0];
  $('overline').textContent = c
    ? worlds[w][0] + '  ·  Lesson ' + c.n
    : w < 0
      ? 'Grade 3   ·   33 lessons'
      : 'Your math universe   ·   ' + pos + ' of 7';
  $('map').setAttribute('aria-pressed', !c);
  $('list').setAttribute('aria-pressed', !!c);
  $('view').className = c ? 'lesson' : '';
  if (!c) $('view').innerHTML = galaxy(w, compact.matches);
  else {
    let same = $('view').dataset.n === String(c.n) && $('board');
    if (!same)
      $('view').innerHTML =
        `<aside class="context">${galaxy(w, false, true)}<h3>${worlds[w][0]}</h3><button data-act="books">${icon('book')} Worktext p. ${books[c.n - 1].opening}</button></aside><div class="board" id="board" role="img"></div>`;
    $('view').dataset.n = c.n;
    $('board').innerHTML = draw(c.n, k) + '<div class="equation enter"></div>';
    $('board').querySelector('.equation').textContent = c.labels[k];
    $('board').setAttribute('aria-label', line + ' ' + c.labels[k]);
    $('actions').innerHTML =
      `<div class="steps" role="group" aria-label="Lesson steps">${c.lines.map((_, i) => `<button aria-label="Step ${i + 1}" data-pos="${first(c.n) + i}" aria-pressed="${k === i}">${i + 1}</button>`).join('')}</div><button class="secondary" data-act="quiz">${done.has(c.n) ? icon('check') : ''}Try it</button>`;
  }
  $('caption').textContent = line;
  $('seek').max = last;
  $('seek').value = pos;
  $('seek').style.setProperty('--percent', (100 * pos) / last + '%');
  $('seek').setAttribute(
    'aria-valuetext',
    c ? 'Lesson ' + c.n + ', step ' + (k + 1) : $('title').textContent,
  );
  $('spot').textContent = c ? 'L' + c.n + ' · ' + (k + 1) + '/4' : end ? 'Finish' : 'Overview';
  $('total').textContent = pos + 1 + ' / ' + frames.length;
  playerUI();
}
function go(to, auto = running) {
  cancel();
  document.body.classList.remove('paused');
  running = false;
  pos = Math.max(0, Math.min(last, to));
  const { c, k, end } = frames[pos];
  if (c || end) {
    resume = pos;
    save('resume', pos);
  }
  history.replaceState(
    null,
    '',
    c ? '#lesson-' + c.n + '-' + (k + 1) : end ? '#finish' : pos ? '#map-' + pos : '#map',
  );
  paint();
  if (auto && !end) play();
}
function toggle() {
  running ? stop() : play();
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
function directory(book = false) {
  let chapter = frames[pos].c;
  overlay(
    book ? 'i-Ready books' : 'Choose a lesson',
    book ? 'index' : 'list',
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
                  `<button class="row ${chapter === c ? 'current' : ''}" ${book ? 'data-book="' + c.n + '"' : 'data-pos="' + first(c.n) + '"'}><b>${String(c.n).padStart(2, '0')}</b>${c.title}${!book && done.has(c.n) ? icon('check') : ''}</button>`,
              )
              .join(''),
        )
        .join(''),
  );
  if (chapter) $('body').querySelector('.current')?.scrollIntoView({ block: 'center' });
}
function references(n) {
  const b = books[n - 1],
    v = b.volume;
  const base =
    '/ruchika/grade3/iready-interactive' + (v === 2 ? '/volumes/2' : '') + '/lessons/' + n;
  overlay(
    'Lesson ' + n + ' books',
    'sources',
    `<span class="eyebrow">i-Ready Classroom Mathematics · Volume ${v}</span><h3>${chapters[n - 1].title}</h3><p>The animation starts with the idea on student page ${b.opening}. The drawings, narration and Try it questions are made for this tour.</p><label for="spread">Original book pages</label><select id="spread">${b.pages.map(([s, t], i) => `<option value="${i}" ${s === b.opening ? 'selected' : ''}>Student ${s}-${s + 1} · Teacher ${t}-${t + 1}</option>`).join('')}</select><div id="pages"></div><p>Student pages use printed numbers. Teacher pages use the online reader numbers.</p><div class="pair"><a href="${base}" target="_blank" rel="noopener">Open lesson ${icon('external')}</a><button data-act="index">All books</button></div>`,
  );
  const links = () => {
    const [s, t] = b.pages[+$('spread').value];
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
const openBooks = () => (frames[pos].c ? references(frames[pos].c.n) : directory(true));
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
  if (d.world !== undefined) return jump(first(worlds[+d.world][1]));
  if (d.pos !== undefined)
    return jump(+d.pos, mode ? true : d.pos === String(resume) && !frames[pos].c ? true : running);
  if (d.book) return references(+d.book);
  ({
    books: openBooks,
    index: () => directory(true),
    jump: () => jump(first(1)),
    start: play,
    quiz,
  })[d.act]?.();
});
$('voice').onclick = () => {
  if (!speakable) {
    notice('This browser has no narration voice. Captions are on.');
    return;
  }
  voice = !voice;
  if (voice && volume === 0) {
    volume = 0.9;
    $('volume').value = 90;
  }
  if (!voice) cc = true;
  save('voice', voice);
  running || voice ? play() : playerUI();
};
$('volume').onchange = () => {
  volume = +$('volume').value / 100;
  voice = volume > 0 && speakable;
  save('volume', volume);
  if (!voice) cc = true;
  running ? play() : playerUI();
};
$('speed').onclick = () => {
  speed = { 1: 1.25, 1.25: 1.5, 1.5: 2, 2: 0.75, 0.75: 1 }[speed];
  running ? play() : playerUI();
};
$('cc').onclick = () => {
  if (!voice) {
    notice('Captions stay on when the voice is off.');
    return;
  }
  cc = !cc;
  playerUI();
};
$('prev').onclick = () => go(pos - 1);
$('next').onclick = () => go(pos + 1);
$('play').onclick = toggle;
$('again').onclick = () => jump(pos);
let seeking = false,
  restore = false;
$('seek').oninput = (e) => {
  if (!seeking) {
    restore = running;
    seeking = true;
  }
  go(+e.target.value, false);
};
$('seek').onchange = () => {
  seeking = false;
  if (restore && pos !== last) play();
};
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
document.addEventListener('keydown', (e) => {
  if (mode || e.target.matches('input,button,select,a') || e.metaKey || e.altKey || e.ctrlKey)
    return;
  if (e.target.closest('[data-world]') && ['Enter', ' '].includes(e.key)) {
    e.preventDefault();
    jump(first(worlds[+e.target.closest('[data-world]').dataset.world][1]));
    return;
  }
  if (e.key === ' ') {
    e.preventDefault();
    toggle();
  } else if (e.key === 'ArrowRight') go(pos + 1);
  else if (e.key === 'ArrowLeft') go(pos - 1);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && running) stop();
});
window.onpagehide = cancel;
compact.onchange = () => {
  if (!frames[pos].c) paint();
};
window.onhashchange = () => go(fromHash(), false);
go(fromHash(), false);
