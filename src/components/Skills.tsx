import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Database,
  Smartphone,
  Layers,
  Cpu,
  Wrench,
} from "lucide-react";

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend",
      skills: [
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Next.js",
        "HTML5",
        "CSS3",
      ],
    },
    {
      icon: Palette,
      title: "UI & Styling",
      skills: [
        "Tailwind CSS",
        "Shadcn UI",
        "Material UI",
        "Ant Design",
        "Responsive Design",
      ],
    },
    {
      icon: Database,
      title: "State & APIs",
      skills: [
        "Redux Toolkit",
        "Zustand",
        "React Query",
        "REST APIs",
        "Axios",
        "Firebase",
        "Pusher",
      ],
    },
    {
      icon: Smartphone,
      title: "Mobile",
      skills: ["Flutter", "Dart", "BLoC Pattern", "Firebase"],
    },
    {
      icon: Layers,
      title: "Software Engineering",
      skills: [
        "Clean Architecture",
        "SOLID Principles",
        "Design Patterns",
        "UML",
      ],
    },
    {
      icon: Cpu,
      title: "AI & Search",
      skills: [
        "RAG",
        "AI Agents",
        "Knowledge Bases",
        "Information Retrieval",
        "BERT & FAISS",
        "TF-IDF & BM25",
        "Python",
      ],
    },
  ];

  const toolsAndPractices = [
    "Git",
    "GitHub",
    "Postman",
    "Agile / Scrum",
    "SEO Optimization",
    "Component-Based Architecture",
    "React Flow",
    "Leaflet",
    "Recharts",
    "Zod",
    "i18next",
    "Arabic RTL",
    "MySQL",
    "Accessibility (a11y)",
  ];

  return (
    <section
      id="skills"
      className="py-16 lg:py-20 bg-background relative overflow-hidden"
    >
      <div className="section-container max-w-5xl relative z-10">
        {/* Compact Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#FCE7F0] dark:bg-pink-500/15 text-[#B54D72] dark:text-pink-200 text-xs font-semibold tracking-wider uppercase mb-3">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Skills &amp; <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Core technologies, architectural practices, and modern tools I use
            to build scalable applications.
          </p>
        </motion.div>

        {/* Clean Compact 3-Column Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
              className="group rounded-2xl bg-white dark:bg-card border border-[#F3D2DF] dark:border-border hover:border-[#E68AA8] p-5 shadow-[0_8px_24px_-14px_rgba(230,138,168,0.18)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#F5D6E2]/70 dark:border-border">
                <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 group-hover:bg-[#E68AA8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                  <category.icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Clean Pastel Skill Pills */}
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-[#FFF5F9] dark:bg-pink-500/10 text-[#6B3B52] dark:text-pink-100 border border-[#F5D6E2]/80 dark:border-pink-500/20 text-xs font-medium hover:bg-[#FCE7F0] hover:text-[#B54D72] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Tools & Practices Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-6 rounded-2xl bg-[#FFF7FA] dark:bg-card border border-[#F3D2DF] dark:border-border p-5"
        >
          <div className="flex items-center gap-2 mb-3.5">
            <Wrench className="w-4 h-4 text-[#C76485] dark:text-pink-300" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B54D72] dark:text-pink-200">
              Tools, Libraries &amp; Practices
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {toolsAndPractices.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full bg-white dark:bg-background text-xs font-medium text-foreground/85 border border-[#F5D6E2] dark:border-border hover:border-[#E68AA8] hover:text-[#B54D72] transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
