export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tags?: string[];
  links?: { label: string; url: string }[];
}

export const experiences: ExperienceItem[] = [
  {
    title: "Frontend Developer",
    company: "Reem Link Software",
    period: "April 2026 – Present",
    location: "Full-Time · On-Site",
    description:
      "Building scalable enterprise dashboards and SEO-optimized web apps using React.js, TypeScript, and Next.js in an Agile/Scrum team.",
    achievements: [
      "Architect reusable UI systems with Clean Architecture, Redux Toolkit, Zustand & React Query.",
      "Core contributor to enterprise Event & Workforce Management platforms with RBAC and Arabic RTL.",
      "Deliver responsive, SEO-friendly Next.js interfaces alongside backend and design teams.",
    ],
    tags: ["React.js", "TypeScript", "Next.js", "Zustand", "React Query"],
    links: [
      { label: "reemlink.com", url: "https://reemlink.com/" },
      { label: "ReemLink Workspace", url: "https://tasks.reemlink.com/login" },
    ],
  },
  {
    title: "Freelance Frontend Developer",
    company: "Self-Employed",
    period: "2024 – 2026",
    location: "Remote",
    description:
      "Delivered responsive, client-tailored web applications with modern React, TypeScript, and Tailwind CSS.",
    achievements: [
      "Built reusable component systems and RESTful API integrations for diverse business needs.",
      "Focused on performance, clean code, and responsive mobile-first UX.",
    ],
    tags: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    links: [{ label: "GitHub", url: "https://github.com/YumnaAtaba3" }],
  },
  {
    title: "Frontend Developer Trainee",
    company: "IXCoders",
    period: "Oct 2025 – Jan 2026",
    location: "On-Site",
    description:
      "Developed responsive React.js interfaces and reusable components in collaborative Agile team projects.",
    achievements: [
      "Built modular React interfaces following modern frontend best practices.",
      "Collaborated using Git workflows and Agile sprint practices.",
    ],
    tags: ["React.js", "JavaScript", "Agile/Scrum", "Git"],
    links: [{ label: "IXCoders", url: "https://ixcoders.com" }],
  },
  {
    title: "Frontend Development Trainee",
    company: "Sanad Youth",
    period: "Aug 2025 – Oct 2025",
    location: "Damascus · On-Site",
    description:
      "Gained hands-on experience building practical frontend projects with React.js, TypeScript, Redux, and Tailwind CSS.",
    achievements: [
      "Built responsive, accessible interfaces with structured state management.",
      "Applied TypeScript and Redux across real-world training projects.",
    ],
    tags: ["React.js", "TypeScript", "Redux", "Tailwind CSS"],
    links: [{ label: "Sanad Youth", url: "https://sanadyouth.org" }],
  },
];
