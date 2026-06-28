import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
          <Sparkles className="size-3.5" /> 40+ hands-on courses
        </div>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
          Learn the skills to build your future
        </h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          Project-based video courses in web development, design, data, and marketing — learn at
          your own pace and track your progress.
        </p>
        <div className="mt-8 flex flex-wrap gap-8">
          {[
            ["40+", "Courses"],
            ["75K+", "Students"],
            ["4.8★", "Avg. rating"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="text-2xl font-bold">{v}</div>
              <div className="text-sm text-indigo-200">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
