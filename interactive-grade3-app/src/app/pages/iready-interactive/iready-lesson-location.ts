const views = ['teaching', 'try-it', 'student', 'teacher', 'visual-lab', 'math-stories', 'understand'] as const;
export type LessonURLView = (typeof views)[number];

type Query = { get(name: string): string | null };
type Entry = { readonly key: string; readonly pages: readonly number[] };
export type LessonLocation = { view: LessonURLView; session: number; activity: string | null; page: number | null; practice?: 'typed' | null; exercise?: number | null };

export function readLessonView(query: Query): LessonURLView {
  return views.find(view => view === query.get('view')) ?? 'teaching';
}

export function matchesLessonLocation(query: Query, state: LessonLocation): boolean {
  return query.get('view') === state.view && query.get('session') === String(state.session)
    && query.get('activity') === state.activity && query.get('page') === (state.page === null ? null : String(state.page))
    && query.get('practice') === (state.practice ?? null)
    && query.get('exercise') === (state.exercise == null ? null : String(state.exercise));
}

/** Find the original printed page inside this lesson only, including old page-only bookmarks. */
export function resolveLessonPosition(query: Query, sessions: readonly number[], entries: (session: number) => readonly Entry[]) {
  const requested = Number(query.get('session'));
  const page = Number(query.get('page'));
  const key = query.get('activity');
  const start = sessions.includes(requested) ? requested : sessions[0] ?? 1;
  const ordered = [start, ...sessions.filter(n => n !== start)];
  const options = ordered.flatMap(session => entries(session).map((entry, index) => ({ session, entry, index })));
  const selected = options.find(o => o.entry.key === key && o.entry.pages.includes(page))
    ?? options.find(o => o.entry.key === key)
    ?? options.find(o => o.entry.pages.includes(page))
    ?? options.find(o => o.session === start);
  return selected ? {
    session: selected.session,
    index: selected.index,
    pageIndex: Math.max(0, selected.entry.pages.indexOf(page)),
  } : { session: start, index: 0, pageIndex: 0 };
}
