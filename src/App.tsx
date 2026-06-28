import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { CourseCatalog } from "./components/CourseCatalog";
import { CoursePlayer } from "./components/CoursePlayer";
import { courses } from "./data";

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null);
  const course = courses.find((c) => c.id === openId) ?? null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onHome={() => setOpenId(null)} />

      <main className="flex-1">
        {course ? (
          <CoursePlayer course={course} onBack={() => setOpenId(null)} />
        ) : (
          <CourseCatalog onOpen={setOpenId} />
        )}
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} LearnHub · A demo project by Prabhu V
      </footer>
    </div>
  );
}
