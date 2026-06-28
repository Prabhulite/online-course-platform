import { useState } from "react";
import { ArrowLeft, CheckCircle2, Circle, Clock, Play, Star, Users } from "lucide-react";
import type { Course } from "../data";
import { getCompleted, toggleLesson } from "../lib/progress";

export function CoursePlayer({ course, onBack }: { course: Course; onBack: () => void }) {
  const [completed, setCompleted] = useState<string[]>(() => getCompleted(course.id));
  const [activeLesson, setActiveLesson] = useState(course.lessons[0]);

  const pct = Math.round((completed.length / course.lessons.length) * 100);

  function toggle(id: string) {
    setCompleted(toggleLesson(course.id, id));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <button
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="size-4" /> Back to courses
      </button>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div
            className={`relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${course.gradient} text-white`}
          >
            <div className="text-center">
              <div className="mx-auto grid size-16 place-items-center rounded-full bg-white/20 backdrop-blur">
                <Play className="size-7 translate-x-0.5 fill-white" />
              </div>
              <div className="mt-3 font-medium">{activeLesson.title}</div>
              <div className="text-sm text-white/70">{activeLesson.duration}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
              {course.level} · {course.category}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">{course.title}</h1>
            <p className="mt-2 text-slate-600">{course.description}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1 font-medium text-amber-500">
                <Star className="size-4 fill-amber-400 text-amber-400" /> {course.rating}
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-4" /> {course.students.toLocaleString()} students
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-4" /> {course.hours}h total
              </span>
              <span>
                by <span className="font-medium text-slate-700">{course.instructor}</span>
              </span>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Course content</h2>
            <span className="text-sm text-slate-500">
              {completed.length}/{course.lessons.length}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-1 text-xs text-slate-500">{pct}% complete</div>

          <ul className="mt-4 space-y-1">
            {course.lessons.map((l, i) => {
              const done = completed.includes(l.id);
              const isActive = l.id === activeLesson.id;
              return (
                <li key={l.id}>
                  <div
                    className={`flex items-center gap-3 rounded-lg p-2 ${
                      isActive ? "bg-indigo-50" : "hover:bg-slate-50"
                    }`}
                  >
                    <button onClick={() => toggle(l.id)} className="shrink-0" aria-label="Toggle complete">
                      {done ? (
                        <CheckCircle2 className="size-5 text-emerald-500" />
                      ) : (
                        <Circle className="size-5 text-slate-300" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveLesson(l)}
                      className="flex flex-1 items-center justify-between gap-2 text-left"
                    >
                      <span className={`text-sm ${done ? "text-slate-400 line-through" : "text-slate-700"}`}>
                        {i + 1}. {l.title}
                      </span>
                      <span className="text-xs text-slate-400">{l.duration}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
