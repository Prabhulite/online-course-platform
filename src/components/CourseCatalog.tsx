import { useState } from "react";
import { categories, courses } from "../data";
import { CourseCard } from "./CourseCard";
import { Hero } from "./Hero";

export function CourseCatalog({ onOpen }: { onOpen: (id: string) => void }) {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? courses : courses.filter((c) => c.category === active);

  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Explore courses</h2>
            <p className="text-sm text-slate-500">{filtered.length} courses</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active === c
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CourseCard key={c.id} course={c} onOpen={() => onOpen(c.id)} />
          ))}
        </div>
      </section>
    </>
  );
}
