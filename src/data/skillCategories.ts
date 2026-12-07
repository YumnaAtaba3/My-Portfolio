export interface SkillCategory {
  title: string;
  skills: string[];
  gradientClass: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend & Mobile",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Next.js",
      "HTML5",
      "CSS3",
      "Flutter",
      "Dart",
    ],
    gradientClass: "bg-gradient-primary",
  },
  {
    title: "UI, Styling & State",
    skills: [
      "Tailwind CSS",
      "Shadcn UI",
      "Material UI",
      "Ant Design",
      "Redux Toolkit",
      "Zustand",
      "React Query",
      "BLoC",
    ],
    gradientClass: "bg-gradient-secondary",
  },
  {
    title: "Architecture, APIs & AI",
    skills: [
      "REST APIs",
      "Axios",
      "Firebase",
      "Pusher",
      "Clean Architecture",
      "SOLID Principles",
      "Design Patterns",
      "RAG & AI Agents",
      "Python",
      "Agile/Scrum",
    ],
    gradientClass: "bg-gradient-accent",
  },
];
