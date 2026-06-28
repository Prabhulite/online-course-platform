// Tracks lesson completion per course in localStorage.

const KEY = "learnhub:progress";

type Store = Record<string, string[]>; // courseId -> completed lesson ids

function read(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function write(store: Store) {
  localStorage.setItem(KEY, JSON.stringify(store));
}

export function getCompleted(courseId: string): string[] {
  return read()[courseId] ?? [];
}

export function toggleLesson(courseId: string, lessonId: string): string[] {
  const store = read();
  const set = new Set(store[courseId] ?? []);
  if (set.has(lessonId)) {
    set.delete(lessonId);
  } else {
    set.add(lessonId);
  }
  store[courseId] = [...set];
  write(store);
  return store[courseId];
}

export function progressPercent(courseId: string, totalLessons: number): number {
  if (totalLessons === 0) return 0;
  return Math.round((getCompleted(courseId).length / totalLessons) * 100);
}
