import { Clock, Star, Users } from "lucide-react";
import type { Course } from "../data";
import { progressPercent } from "../lib/progress";

export function CourseCard({ course, onOpen }: { course: Course; onOpen: () => void }) {
  const progress = progressPercent(course.id, course.lessons.length);

  return (
    <button
      onClick={onOpen}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200"
    >
      <div className={`relative h-32 bg-gradient-to-br ${course.gradient}`}>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
          {course.level}
        </span>
        <span className="absolute bottom-3 right-3 text-xs font-medium text-white/90">
          {course.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600">{course.title}</h3>
        <p className="mt-1 text-sm text-slate-500">by {course.instructor}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1 font-medium text-amber-500">
            <Star className="size-3.5 fill-amber-400 text-amber-400" /> {course.rating}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3.5" /> {course.students.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" /> {course.hours}h
          </span>
        </div>

        {progress > 0 && (
          <div className="mt-3">
            <div className="mb-1 flex justify-between text-[11px] text-slate-500">
              <span>{progress}% complete</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between pt-2">
          <span className="font-bold text-slate-900">
            {course.price === 0 ? "Free" : `₹${course.price.toLocaleString()}`}
          </span>
          <span className="text-sm font-medium text-indigo-600">
            {progress > 0 ? "Continue →" : "View course →"}
          </span>
        </div>
      </div>
    </button>
  );
}
