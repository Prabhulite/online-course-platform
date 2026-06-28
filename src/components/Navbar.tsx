import { GraduationCap, Search } from "lucide-react";

export function Navbar({ onHome }: { onHome: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <button onClick={onHome} className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
            <GraduationCap className="size-5" />
          </span>
          LearnHub
        </button>

        <label className="ml-2 hidden flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 md:flex">
          <Search className="size-4" />
          <input
            placeholder="Search for courses…"
            className="w-full bg-transparent outline-none placeholder:text-slate-400"
          />
        </label>

        <nav className="ml-auto flex items-center gap-1 text-sm font-medium text-slate-600">
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Browse
          </a>
          <a href="#" className="hidden rounded-lg px-3 py-2 hover:bg-slate-100 sm:block">
            My Learning
          </a>
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800">
            Sign in
          </button>
        </nav>
      </div>
    </header>
  );
}
