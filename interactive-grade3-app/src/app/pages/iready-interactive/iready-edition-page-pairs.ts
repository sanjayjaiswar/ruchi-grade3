export function editionPages(range: string | undefined): number[] {
  const [start, end = start] = (range?.match(/\d+/g) ?? []).map(Number);
  return Number.isFinite(start) && end >= start
    ? Array.from({length: end - start + 1}, (_, i) => start + i)
    : [];
}

/** Align within the source spread, not the current activity: some activities only use page two. */
export function pairedTeacherPages(activityPages: readonly number[], studentSpread: string | undefined, teacherSpread: string | undefined): number[] {
  const students = editionPages(studentSpread);
  const teachers = editionPages(teacherSpread);
  if (!students.length || students.length !== teachers.length) return [];
  const indexes = activityPages.map(page => students.indexOf(page));
  if (indexes.some(index => index < 0)) return [];
  return indexes.map(index => teachers[index]);
}
