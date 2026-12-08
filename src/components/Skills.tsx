import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Database, Layers, Palette, Smartphone } from "lucide-react";

// Devicon (pinned) — brand logos for the core tiles. Falls back to a monogram if a logo fails.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const logo = (slug: string, variant = "original") => `${DEVICON}/${slug}/${slug}-${variant}.svg`;

interface Tech {
  name: string;
  src?: string;
  /** logos that are black by default and need inverting in dark mode */
  invertDark?: boolean;
}

const coreStack: Tech[] = [
  { name: "React", src: logo("react") },
  { name: "TypeScript", src: logo("typescript") },
  { name: "Next.js", src: logo("nextjs"), invertDark: true },
  { name: "JavaScript", src: logo("javascript") },
  { name: "Tailwind", src: logo("tailwindcss") },
  { name: "Redux", src: logo("redux") },
  { name: "HTML5", src: logo("html5") },
  { name: "CSS3", src: logo("css3") },
];

const mobileStack: Tech[] = [
  { name: "Flutter", src: logo("flutter") },
  { name: "Dart", src: logo("dart") },
  { name: "Firebase", src: logo("firebase") },
];

const groups = [
  {
    icon: Palette,
    title: "UI & Styling",
    skills: ["Tailwind CSS", "Shadcn UI", "Material UI", "Ant Design", "Responsive Design", "Arabic RTL"],
  },
  {
    icon: Database,
    title: "State & APIs",
    skills: ["Redux Toolkit", "Zustand", "React Query", "REST APIs", "Axios", "Pusher"],
  },
  {
    icon: Layers,
    title: "Software Engineering",
    skills: ["Clean Architecture", "SOLID Principles", "Design Patterns", "UML", "Component Architecture", "Agile / Scrum"],
  },
];

const aiSkills = ["RAG", "AI Agents", "Knowledge Bases", "Information Retrieval", "BERT & FAISS", "TF-IDF & BM25", "Python"];

const tools = [
  "Git", "GitHub", "Postman", "React Flow", "Leaflet", "Recharts", "Zod",
  "i18next", "MySQL", "SEO Optimization", "Accessibility (a11y)", "Vite", "Figma",
];

// ---------- pieces ----------
const LogoTile: React.FC<{ tech: Tech; delay: number }> = ({ tech, delay }) => {
  const [failed, setFailed] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
      className="group/tile flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-background/60 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-background hover:shadow-[0_14px_28px_-18px_hsl(var(--primary)/0.6)]"
    >
      {tech.src && !failed ? (
        <img
          src={tech.src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-8 h-8 sm:w-9 sm:h-9 grayscale opacity-60 transition-all duration-300 group-hover/tile:grayscale-0 group-hover/tile:opacity-100 group-hover/tile:scale-110 ${
            tech.invertDark ? "dark:invert" : ""
          }`}
        />
      ) : (
        <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center">
          {tech.name[0]}
        </span>
      )}
      <span className="text-[11px] sm:text-xs font-medium text-foreground/80">{tech.name}</span>
    </motion.div>
  );
};

const CardHead: React.FC<{ icon: React.ElementType; title: string }> = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-2.5 mb-4">
    <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
      <Icon className="w-4 h-4" />
    </span>
    <h3 className="text-sm font-bold text-foreground">{title}</h3>
  </div>
);

const card =
  "h-full rounded-3xl border border-border bg-card p-5 sm:p-6 transition-colors duration-300 hover:border-primary/30";

const reveal = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, delay: i * 0.06 },
});

// ---------- section ----------
const Skills: React.FC = () => (
  <section id="skills" className="relative py-20 lg:py-28 bg-surface/60 dark:bg-surface overflow-hidden">
    <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />

    <div className="section-container max-w-6xl relative z-10">
      {/* Header */}
      <motion.div
        {...reveal(0)}
        className="mb-12"
      >
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span className="w-8 h-px bg-primary" />
            Technical Stack
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground leading-[1.1]">
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
        </div>
      </motion.div>

      {/* Bento grid */}
      <div className="grid gap-4 lg:grid-cols-3 items-stretch">
        {/* Core stack — wide */}
        <motion.div {...reveal(1)} className={`${card} lg:col-span-2`}>
          <CardHead icon={Code2} title="Core Frontend Stack" />
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {coreStack.map((t, i) => (
              <LogoTile key={t.name} tech={t} delay={i * 0.04} />
            ))}
          </div>
        </motion.div>

        {/* Mobile */}
        <motion.div {...reveal(2)} className={`${card} flex flex-col`}>
          <CardHead icon={Smartphone} title="Mobile" />
          <div className="grid grid-cols-3 gap-2.5">
            {mobileStack.map((t, i) => (
              <LogoTile key={t.name} tech={t} delay={i * 0.05} />
            ))}
          </div>
          <p className="mt-auto pt-4 text-[13px] text-muted-foreground leading-relaxed">
            Cross-platform apps with <span className="font-semibold text-foreground">BLoC</span> state
            management and Firebase services.
          </p>
        </motion.div>

        {/* List groups */}
        {groups.map((g, gi) => (
          <motion.div key={g.title} {...reveal(gi + 3)} className={card}>
            <CardHead icon={g.icon} title={g.title} />
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5">
              {g.skills.map((s) => (
                <li key={s} className="flex items-center gap-2 text-[13px] text-foreground/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                  <span className="truncate">{s}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* AI — full width, same card language */}
        <motion.div {...reveal(6)} className={`${card} lg:col-span-3 bg-gradient-to-br from-card via-card to-primary/[0.06]`}>
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
            <div className="lg:w-1/3">
              <CardHead icon={Cpu} title="AI & Information Retrieval" />
              <p className="-mt-1 text-[13px] text-muted-foreground leading-relaxed">
                RAG knowledge bases and agent workflows — applied in my graduation project{" "}
                <span className="font-semibold text-foreground">Flow</span>.
              </p>
            </div>
            <div className="flex-1 flex flex-wrap gap-2">
              {aiSkills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg bg-surface-variant text-[13px] font-medium text-foreground/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tools marquee */}
      <motion.div {...reveal(7)} className="mt-10">
        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Tools &amp; Practices
          <span className="flex-1 h-px bg-border" />
        </p>
        <div className="group/marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max gap-3 animate-marquee group-hover/marquee:[animation-play-state:paused]">
            {[...tools, ...tools].map((t, i) => (
              <span
                key={i}
                aria-hidden={i >= tools.length}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-card border border-border text-[13px] font-medium text-foreground/75"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Skills;
