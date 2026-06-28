# LearnHub — Online Course Platform

A clean, modern online learning platform built with **React + Vite + TypeScript + Tailwind CSS v4**.

Browse a catalog of courses, open a course to watch its lessons, mark lessons
complete, and track your progress — which persists across reloads via `localStorage`.

## Features

- 🎓 **Course catalog** with category filtering
- 🎬 **Course player** with a lesson playlist and active-lesson view
- ✅ **Progress tracking** — completed lessons persist in `localStorage`
- ⭐ Ratings, student counts, durations, and pricing on each course
- 📱 Fully responsive layout

> Course content is defined in [`src/data.ts`](src/data.ts) — replace it with a
> real API/backend to make it production-ready.

## Tech stack

React 19 · Vite 7 · TypeScript · Tailwind CSS v4 · lucide-react

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview the build
```

## License

MIT
