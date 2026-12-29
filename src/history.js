// GitHub Pages can share an origin with unrelated projects. Only touch our keys.
export const recentKey = "interview.recentCourses.v1";
export const drawPrefix = "interview.lastDraw.v1:";

export function clearHistory(storage, ids) {
  const keys = [];
  for (let i=0; i<storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(drawPrefix) && (!ids || ids.has(key.slice(drawPrefix.length)))) keys.push(key);
  }
  for (const key of keys) storage.removeItem(key);
  if (!ids) storage.removeItem(recentKey);
}

export function sameSubmission(before, after) {
  return before && before.mode === after.mode && before.text === after.text
    && before.clip === after.clip && before.choice === after.choice
    && before.materialCitation === after.materialCitation
    && before.followUp?.zh === after.followUp?.zh;
}

export function hasDraft(draft) {
  return Boolean(Number.isInteger(draft?.choice) || draft?.typed?.trim() || draft?.clip || draft?.materialCitation);
}

export function courseId(course) {
  return JSON.stringify([course.institution, course.code || course.title,
    ...(course.archived ? [course.year || "unknown"] : [])]);
}
