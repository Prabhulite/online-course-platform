export type Lesson = { id: string; title: string; duration: string };

export type Course = {
  id: string;
  title: string;
  instructor: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  students: number;
  hours: number;
  price: number;
  gradient: string;
  description: string;
  lessons: Lesson[];
};

export const categories = ["All", "Web Development", "Design", "Data Science", "Marketing"];

export const courses: Course[] = [
  {
    id: "react-from-scratch",
    title: "Modern React from Scratch",
    instructor: "Prabhu V",
    category: "Web Development",
    level: "Beginner",
    rating: 4.8,
    students: 12840,
    hours: 9.5,
    price: 0,
    gradient: "from-sky-500 to-indigo-600",
    description:
      "Learn React 19 from the ground up — components, hooks, state, and building real interactive UIs with Vite and TypeScript.",
    lessons: [
      { id: "l1", title: "Course intro & setup", duration: "08:12" },
      { id: "l2", title: "JSX & components", duration: "14:30" },
      { id: "l3", title: "Props & state", duration: "18:45" },
      { id: "l4", title: "Handling events & forms", duration: "16:20" },
      { id: "l5", title: "useEffect & data fetching", duration: "21:05" },
      { id: "l6", title: "Building a mini project", duration: "27:40" },
    ],
  },
  {
    id: "fullstack-node",
    title: "Full-Stack with Node & Express",
    instructor: "Arjun Kumar",
    category: "Web Development",
    level: "Intermediate",
    rating: 4.7,
    students: 8210,
    hours: 12.0,
    price: 1299,
    gradient: "from-emerald-500 to-teal-600",
    description:
      "Build and deploy production REST APIs with Node.js, Express, and MySQL — auth, validation, and clean architecture.",
    lessons: [
      { id: "l1", title: "Node & Express basics", duration: "12:00" },
      { id: "l2", title: "Routing & middleware", duration: "15:10" },
      { id: "l3", title: "Connecting MySQL", duration: "19:25" },
      { id: "l4", title: "JWT authentication", duration: "22:50" },
      { id: "l5", title: "Deploying to the cloud", duration: "17:35" },
    ],
  },
  {
    id: "uiux-fundamentals",
    title: "UI/UX Design Fundamentals",
    instructor: "Divya R.",
    category: "Design",
    level: "Beginner",
    rating: 4.9,
    students: 15630,
    hours: 7.5,
    price: 999,
    gradient: "from-fuchsia-500 to-pink-600",
    description:
      "Master the principles of great product design — layout, color, typography, and building accessible, delightful interfaces.",
    lessons: [
      { id: "l1", title: "Design thinking", duration: "10:40" },
      { id: "l2", title: "Color & typography", duration: "16:15" },
      { id: "l3", title: "Layout & spacing", duration: "14:05" },
      { id: "l4", title: "Prototyping in Figma", duration: "23:30" },
      { id: "l5", title: "Accessibility basics", duration: "12:55" },
    ],
  },
  {
    id: "python-data-science",
    title: "Python for Data Science",
    instructor: "Karthik S.",
    category: "Data Science",
    level: "Intermediate",
    rating: 4.6,
    students: 9870,
    hours: 14.0,
    price: 1499,
    gradient: "from-amber-500 to-orange-600",
    description:
      "Analyze and visualize data with Python, pandas, and matplotlib — from cleaning datasets to building your first model.",
    lessons: [
      { id: "l1", title: "Python refresher", duration: "13:20" },
      { id: "l2", title: "NumPy & pandas", duration: "24:10" },
      { id: "l3", title: "Data cleaning", duration: "19:50" },
      { id: "l4", title: "Visualization", duration: "21:15" },
      { id: "l5", title: "Intro to ML", duration: "28:00" },
    ],
  },
  {
    id: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    instructor: "Prabhu V",
    category: "Marketing",
    level: "Beginner",
    rating: 4.7,
    students: 7240,
    hours: 6.5,
    price: 0,
    gradient: "from-violet-500 to-purple-600",
    description:
      "Rank higher and grow traffic — keyword research, on-page SEO, link building, and measuring results with analytics.",
    lessons: [
      { id: "l1", title: "How search works", duration: "11:30" },
      { id: "l2", title: "Keyword research", duration: "17:45" },
      { id: "l3", title: "On-page optimization", duration: "15:20" },
      { id: "l4", title: "Link building", duration: "18:10" },
      { id: "l5", title: "Tracking & analytics", duration: "14:40" },
    ],
  },
  {
    id: "advanced-typescript",
    title: "Advanced TypeScript Patterns",
    instructor: "Arjun Kumar",
    category: "Web Development",
    level: "Advanced",
    rating: 4.8,
    students: 5410,
    hours: 8.0,
    price: 1799,
    gradient: "from-blue-600 to-cyan-600",
    description:
      "Level up with generics, conditional types, type-safe APIs, and patterns that scale across large TypeScript codebases.",
    lessons: [
      { id: "l1", title: "Generics deep dive", duration: "20:00" },
      { id: "l2", title: "Conditional & mapped types", duration: "23:15" },
      { id: "l3", title: "Type-safe APIs", duration: "19:40" },
      { id: "l4", title: "Utility types in practice", duration: "16:25" },
    ],
  },
];
