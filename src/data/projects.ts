// ==============================
// projects.ts
// ==============================

export interface Project {
  id: number;
  title: string;
  category: "web" | "mobile";
  techType?: "react" | "vanilla";
  duration: string;
  role: string;
  technologies: string[];
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  features: string[];
  image: string;
  images?: string[];
  imageClassName?: string;
  /** Grid card only: "cover" fills the preview box (good for photos); default shows the whole image. */
  cardImageFit?: "cover" | "contain";
  /** Grid card only: zoom for images narrower than the 2.2:1 preview box (trims empty margins). */
  cardImageScale?: number;
  liveUrl: string;
  githubUrl: string;
}

// New projects from photos-lab (WebP optimized)
import flowBuilderImg from "../assets/photos-lab/flow/Screenshot 2026-09-14 121343.webp";
import flowAnalyticsImg from "../assets/photos-lab/flow/Screenshot 2026-09-14 121132.webp";
import flowTasksImg from "../assets/photos-lab/flow/Screenshot 2026-09-14 121013.webp";
import flowScreen4 from "../assets/photos-lab/flow/Screenshot 2026-09-14 121056.webp";
import flowScreen5 from "../assets/photos-lab/flow/Screenshot 2026-09-14 121239.webp";
import flowScreen6 from "../assets/photos-lab/flow/Screenshot 2026-09-14 121418.webp";

import tasksRolesImg from "../assets/photos-lab/tasks/Screenshot 2026-12-07 095014.webp";
import tasksArchiveImg from "../assets/photos-lab/tasks/Screenshot 2026-12-07 095154.webp";
import tasksLoginImg from "../assets/photos-lab/tasks/Screenshot 2026-12-07 094941.webp";
import tasksScreen4 from "../assets/photos-lab/tasks/Screenshot 2026-12-07 095259.webp";

import reemlinkImg from "../assets/photos-lab/reemlink/Screenshot 2026-12-07 093617.webp";

import ssbEventsImg from "../assets/photos-lab/ssb/Screenshot 2026-09-14 122143.webp";
import ssbLifecycleImg from "../assets/photos-lab/ssb/Screenshot 2026-09-14 122235.webp";
import ssbSupervisorsImg from "../assets/photos-lab/ssb/Screenshot 2026-09-14 122304.webp";
import ssbLoginImg from "../assets/photos-lab/ssb/Screenshot 2026-09-14 122039.webp";

import maxiHeroImg from "../assets/photos-lab/maxi-barber/Screenshot 2026-09-14 122417.webp";
import maxiScreen2 from "../assets/photos-lab/maxi-barber/Screenshot 2026-09-14 122454.webp";
import maxiScreen3 from "../assets/photos-lab/maxi-barber/Screenshot 2026-09-14 2522.webp";

// Existing core projects (WebP optimized)
import umbraImg from "../assets/umbra-cropped.webp";
import finzaImg from "../assets/finza.webp";
import complaintsImg from "../assets/compliants.webp";
import ecomScreenshot from "../assets/ecom-store.webp";

export const projects: Project[] = [
  {
    id: 1,
    title: "Flow — AI-Powered Workflow Automation Platform",
    category: "web",
    techType: "react",
    duration: "July 2026",
    role: "Frontend Developer | AI Integration (Graduation Project)",
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "React Flow",
      "Python",
      "RAG",
    ],
    description:
      "A no-code visual workflow automation platform supporting sequential, branching, and parallel execution, integrated with AI Agents and RAG Knowledge Bases.",
    challenge:
      "Designing an intuitive node-based canvas capable of configuring complex conditional workflows, human-in-the-loop approvals, and real-time AI execution analytics.",
    solution:
      "Built a modular React Flow visual builder with Zustand state management, interactive node configuration panels, human task boards, and Python RAG service integration.",
    outcome:
      "Delivered a complete graduation project featuring live workflow generation, execution monitoring, performance analytics, and team management.",
    features: [
      "No-code visual workflow builder (React Flow)",
      "AI Agent & RAG Knowledge Base interfaces",
      "Human-in-the-loop task approval board",
      "Real-time execution analytics & bottleneck tracking",
    ],
    image: flowBuilderImg,
    images: [
      flowBuilderImg,
      flowAnalyticsImg,
      flowTasksImg,
      flowScreen4,
      flowScreen5,
      flowScreen6,
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "SSB — Event & Workforce Management Platform",
    category: "web",
    techType: "react",
    duration: "May 2026",
    role: "Frontend Developer — Reem Link Software",
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "Leaflet",
      "Recharts",
      "Zod",
      "Firebase",
      "i18next",
    ],
    description:
      "An enterprise event lifecycle and security workforce management platform (SSB) for coordinating events, security guards, supervisors, applications, and live operational monitoring.",
    challenge:
      "Managing multi-stage event lifecycles, interactive geolocation maps, supervisor permissions, and real-time notifications in a full Arabic RTL enterprise dashboard.",
    solution:
      "Built modular React and TypeScript interfaces with Leaflet interactive maps, Zustand & React Query state management, Zod validation, RBAC controls, and Firebase notifications.",
    outcome:
      "Streamlined end-to-end event coordination, staff onboarding, attendance, and operational oversight for security and event teams.",
    features: [
      "Event lifecycle management (draft, upcoming, active, closed, completed)",
      "Interactive Leaflet map & venue geofencing",
      "Role-based access control (RBAC) for supervisors & staff",
      "Applications, attendance, analytics & Arabic RTL support",
    ],
    image: ssbEventsImg,
    images: [ssbEventsImg, ssbLifecycleImg, ssbSupervisorsImg, ssbLoginImg],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "ReemLink Workspace — Enterprise Tasks & Archive Platform",
    category: "web",
    techType: "react",
    duration: "2026",
    role: "Frontend Developer — Reem Link Software",
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "Zod",
      "i18next",
    ],
    description:
      "An enterprise workspace platform for company hierarchy & RBAC role trees, project and task tracking, employee requests, audit logs, and an electronic document archive with a built-in rich editor.",
    challenge:
      "Designing a visual hierarchical roles tree and an in-browser rich document archive editor while maintaining clean bilingual RTL/LTR usability.",
    solution:
      "Architected scalable feature modules with TypeScript, Zustand, React Query, interactive org-chart permissions, and seamless document editing and archiving workflows.",
    outcome:
      "Centralized team operations, permissions, and document archiving in one unified workspace.",
    features: [
      "Interactive hierarchical RBAC roles & permissions tree",
      "Electronic archive with built-in document editor",
      "Projects, tasks, employee requests & audit logs",
      "Full Arabic RTL & English interface",
    ],
    image: tasksRolesImg,
    images: [tasksRolesImg, tasksArchiveImg, tasksScreen4, tasksLoginImg],
    liveUrl: "https://tasks.reemlink.com/login",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "ReemLink Software — Digital Solutions Platform",
    category: "web",
    techType: "react",
    duration: "2026",
    role: "Frontend Developer — Reem Link Software",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "SEO Optimization",
      "i18next",
    ],
    description:
      "The official corporate web platform for Reem Link Software showcasing integrated digital management systems, services, methodology, and interactive product previews.",
    challenge:
      "Delivering a high-converting, SEO-optimized bilingual corporate presence that clearly communicates complex enterprise software solutions.",
    solution:
      "Built a responsive, fast-loading interface with clean Arabic RTL typography, structured service showcases, and interactive device mockups.",
    outcome:
      "Elevated brand visibility and streamlined client onboarding across multiple markets.",
    features: [
      "SEO-friendly architecture",
      "Bilingual Arabic RTL / English interface",
      "Responsive device mockups & service catalog",
      "Direct inquiry & WhatsApp integration",
    ],
    image: reemlinkImg,
    images: [reemlinkImg],
    liveUrl: "https://reemlink.com/",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Maxi Barber Shop — Luxury Grooming Web App",
    category: "web",
    techType: "react",
    duration: "2026",
    role: "Frontend Developer",
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "i18next",
      "Responsive Design",
    ],
    description:
      "A luxury European barbershop web application built for Maxi Barber Shop in Appenweier, featuring service menus, gallery, client reviews, and route planning.",
    challenge:
      "Creating an upscale, dark-and-gold luxury aesthetic with multilingual support and clear calls to action for local clients.",
    solution:
      "Built a responsive React and TypeScript interface with refined serif typography, multilingual switching, and quick navigation to services and location.",
    outcome:
      "Provided a distinctive online presence reflecting the shop's premium grooming standards.",
    features: [
      "Luxury gold-on-dark visual identity",
      "Multilingual German / English support",
      "Services, gallery, and customer reviews",
      "Quick call and route planning integration",
    ],
    image: maxiHeroImg,
    images: [maxiHeroImg, maxiScreen2, maxiScreen3],
    liveUrl: "https://www.maxibarbershop.com/",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "Finza — Advanced Banking System",
    category: "web",
    techType: "react",
    duration: "2025",
    role: "Software Engineer — Academic Project",
    technologies: [
      "React.js",
      "TypeScript",
      "MySQL",
      "UML",
      "Design Patterns",
      "SOLID Principles",
    ],
    description:
      "A modular banking system designed with SOLID principles and six software design patterns: Strategy, State, Observer, Composite, Adapter, and Chain of Responsibility.",
    challenge:
      "Avoiding monolithic banking logic by cleanly structuring complex accounts, transactions, notifications, and external integrations.",
    solution:
      "Architected a decoupled system using behavioral and structural design patterns paired with full UML documentation and a clean React/TypeScript interface.",
    outcome:
      "Delivered a scalable, maintainable banking platform demonstrating clean software architecture.",
    features: [
      "6 Design Patterns (Strategy, State, Observer, Composite, Adapter, Chain of Responsibility)",
      "Hierarchical account & transaction management",
      "Scheduled transfers & real-time notifications",
      "Comprehensive UML architecture documentation",
    ],
    image: finzaImg,
    cardImageScale: 1.25,
    liveUrl: "#",
    githubUrl: "https://github.com/danasaadeh/advanced-banking-system",
  },
  {
    id: 7,
    title: "Umbra — Visitor Management Platform",
    category: "web",
    techType: "react",
    duration: "2024",
    role: "Frontend Developer — Digit Innovation Center, Damascus",
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Pusher",
    ],
    description:
      "A real-time visitor management dashboard developed for Digit Innovation Center in Damascus, integrating REST APIs and Pusher for live updates and visitor operations.",
    challenge:
      "Providing instant visibility into visitor check-ins, events, and access control with zero manual page refreshes.",
    solution:
      "Built a responsive React and TypeScript dashboard powered by RESTful APIs and Pusher WebSockets for live state synchronization.",
    outcome:
      "Delivered a reliable real-time operations platform for efficient center management.",
    features: [
      "Real-time visitor tracking via Pusher",
      "Dynamic operational dashboards",
      "Event & access control management",
      "Clean, responsive TypeScript UI",
    ],
    image: umbraImg,
    imageClassName: "object-center",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 8,
    title: "Complaints Management System",
    category: "web",
    techType: "react",
    duration: "2025",
    role: "Frontend Developer",
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Shadcn UI",
      "Zustand",
      "React Query",
      "i18next",
    ],
    description:
      "A scalable complaints management system for government entities providing end-to-end complaint lifecycle tracking, role-based access, analytics, and audit logs.",
    challenge:
      "Handling complex multi-role workflows, caching, and bilingual English/Arabic interfaces with high performance.",
    solution:
      "Implemented feature-based architecture with React Query caching, Zustand state, Shadcn UI components, and strict RBAC routing.",
    outcome:
      "Delivered a production-ready civic platform with clean architecture and responsive accessibility.",
    features: [
      "Full complaint lifecycle & version tracking",
      "Role-based authentication & protected routes",
      "KPI statistics dashboard & activity logs",
      "Bilingual English & Arabic RTL support",
    ],
    image: complaintsImg,
    cardImageScale: 1.25,
    liveUrl: "#",
    githubUrl: "https://github.com/YumnaAtaba3/complaints-system",
  },
  {
    id: 9,
    title: "Key-Work — E-Commerce Web Application",
    category: "web",
    techType: "react",
    duration: "2025",
    role: "Frontend Developer",
    technologies: [
      "React.js",
      "TypeScript",
      "Material UI",
      "Framer Motion",
      "Axios",
      "React Router",
    ],
    description:
      "A modern, fully responsive e-commerce web application with dynamic product listings, cart management, authentication, and smooth UI transitions.",
    challenge:
      "Building a complete, responsive shopping experience with fluid animations and persistent cart state.",
    solution:
      "Implemented a modular React and TypeScript storefront using Material UI, Framer Motion, and Axios.",
    outcome:
      "Delivered an engaging, polished e-commerce web application.",
    features: [
      "Dynamic product catalog & filtering",
      "Interactive cart & checkout flow",
      "Authentication & persistent state",
      "Smooth Framer Motion transitions",
    ],
    image: ecomScreenshot,
    liveUrl: "https://key-work-ecommerce-final.vercel.app/",
    githubUrl: "https://github.com/YumnaAtaba3/E-commerce-Final-project",
  },
  {
    id: 10,
    title: "Hotel & Travel Booking App",
    category: "mobile",
    duration: "2024",
    role: "Mobile Frontend Developer",
    technologies: ["Flutter", "Dart", "BLoC", "Firebase", "Google Maps API"],
    description:
      "A cross-platform mobile application for hotel and flight bookings with interactive maps, real-time Firebase backend, and clean BLoC state management.",
    challenge:
      "Integrating booking flows, interactive map search, and real-time updates seamlessly across Android and iOS.",
    solution:
      "Built the mobile app in Flutter using the BLoC pattern, Firebase services, and Google Maps API.",
    outcome:
      "Delivered a smooth, responsive cross-platform travel booking experience.",
    features: [
      "Cross-platform Flutter architecture",
      "Hotel & flight booking flows",
      "Google Maps integration",
      "BLoC state management & Firebase sync",
    ],
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop",
    cardImageFit: "cover",
    liveUrl: "#",
    githubUrl: "#",
  },
];

// ==============================
// Routing helpers (case study pages)
// ==============================

/** URL-friendly slug from the project name, e.g. "Flow — AI..." -> "flow" */
export const getProjectSlug = (project: Project) =>
  project.title
    .split(" — ")[0]
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getProjectBySlug = (slug?: string) =>
  projects.find((p) => getProjectSlug(p) === slug);
