import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Languages,
  Briefcase,
  Workflow,
  Code2,
  Layers,
  Cpu,
} from "lucide-react";

const About: React.FC = () => {
  const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "10+", label: "Key Projects" },
    { value: "20+", label: "Technologies" },
    { value: "81.55%", label: "Graduation GPA" },
  ];

  const focuses = [
    {
      icon: Code2,
      title: "Frontend & Enterprise Web",
      text: "React.js, TypeScript, Next.js, Zustand & React Query",
    },
    {
      icon: Layers,
      title: "Software Architecture",
      text: "Clean Architecture, SOLID Principles & Design Patterns",
    },
    {
      icon: Cpu,
      title: "AI Workflows & Mobile",
      text: "RAG, AI Agents, Visual Flows & Flutter",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-16 lg:py-20 bg-surface/60 dark:bg-background overflow-hidden"
    >
      <div className="section-container max-w-5xl relative z-10">
        {/* Compact Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#FCE7F0] dark:bg-pink-500/15 text-[#B54D72] dark:text-pink-200 text-xs font-semibold tracking-wider uppercase mb-3">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Crafting Clean &amp; Scalable{" "}
            <span className="text-primary">Web Experiences</span>
          </h2>
        </motion.div>

        {/* Clean 2-Column Editorial Layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative + Inline Focuses + Minimalist Stats */}
          <motion.div
            className="lg:col-span-7 space-y-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                I'm a <span className="text-foreground font-medium">Software Engineer &amp; Frontend Developer</span>{" "}
                with 2+ years of experience building responsive, scalable,
                production-ready web applications using React.js, TypeScript,
                JavaScript (ES6+), and Next.js.
              </p>
              <p>
                With a strong focus on Clean Architecture, SOLID principles,
                and Design Patterns, I build reusable component systems,
                integrate RESTful APIs, and manage complex state with Redux
                Toolkit, Zustand, and React Query. Currently, I work full-time
                at{" "}
                <a
                  href="https://reemlink.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline underline-offset-4"
                >
                  Reem Link Software
                </a>{" "}
                in an Agile/Scrum environment.
              </p>
            </div>

            {/* Clean Focus List (No Card Clutter) */}
            <div className="space-y-3.5 pt-2">
              {focuses.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Minimalist Horizontal Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#F5D6E2] dark:border-border">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-2xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Single Unified Profile Info Panel */}
          <motion.div
            className="lg:col-span-5 rounded-3xl bg-[#FFF7FA] dark:bg-card border border-[#F5D6E2] dark:border-border p-6 sm:p-7 divide-y divide-[#F5D6E2]/80 dark:divide-border/70 shadow-[0_12px_32px_-12px_rgba(230,138,168,0.16)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Current Role */}
            <div className="pb-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#E68AA8] text-white flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  Current Role
                </p>
                <p className="text-sm font-semibold text-foreground">
                  Frontend Developer
                </p>
                <a
                  href="https://reemlink.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  Reem Link Software • Full-Time
                </a>
              </div>
            </div>

            {/* Education */}
            <div className="py-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  Education
                </p>
                <p className="text-sm font-semibold text-foreground">
                  B.Sc. Information Technology Engineering
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Damascus University • 2022 – 2026
                </p>
                <p className="text-xs text-muted-foreground">
                  GPA: 81.55% • Graduated 2026
                </p>
              </div>
            </div>

            {/* Graduation Project */}
            <div className="py-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0">
                <Workflow className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  Graduation Project
                </p>
                <p className="text-sm font-semibold text-foreground">
                  AI-Powered Workflow Automation
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  No-code visual builder &amp; RAG Knowledge Base
                </p>
              </div>
            </div>

            {/* Languages */}
            <div className="pt-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0">
                <Languages className="w-4 h-4" />
              </div>
              <div className="w-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
                  Languages
                </p>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-foreground font-medium">
                    Arabic <span className="text-muted-foreground font-normal">(Native)</span>
                  </span>
                  <span className="text-foreground font-medium">
                    English <span className="text-muted-foreground font-normal">(Professional)</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
