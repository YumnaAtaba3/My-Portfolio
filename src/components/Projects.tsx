import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Github,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProjectScreensSwap from "@/components/CardSwap/ProjectScreensSwap";
import { Project, getProjectSlug, projects } from "@/data/projects";

// ================= Helpers =================
const hasLink = (url?: string) => !!url && url !== "#";

const getGallery = (project: Project) =>
  project.images && project.images.length > 0
    ? project.images
    : [project.image];

/** "Flow — AI-Powered Workflow" -> { name: "Flow", tagline: "AI-Powered Workflow" } */
const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(" — ");
  return { name, tagline: rest.join(" — ") };
};


const INITIAL_VISIBLE = 7; // featured + 6 grid cards

// ================= Shared UI bits =================
const TechPill: React.FC<{ children: React.ReactNode; muted?: boolean }> = ({
  children,
  muted,
}) => (
  <span
    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border ${
      muted
        ? "bg-muted text-muted-foreground border-transparent"
        : "bg-primary/[0.07] text-primary-dark dark:text-primary-light border-primary/15"
    }`}
  >
    {children}
  </span>
);

const ProjectLinks: React.FC<{ project: Project; size?: "sm" | "md" }> = ({
  project,
  size = "sm",
}) => {
  const base =
    size === "md"
      ? "px-5 py-2.5 text-sm gap-2"
      : "px-3.5 py-1.5 text-xs gap-1.5";
  const icon = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-2">
      {hasLink(project.liveUrl) && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center rounded-full font-semibold bg-primary text-white shadow-[0_8px_20px_-8px_hsl(var(--primary)/0.7)] hover:bg-primary-dark transition-colors ${base}`}
        >
          <ExternalLink className={icon} />
          Live Demo
        </a>
      )}
      {hasLink(project.githubUrl) && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center rounded-full font-semibold border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary transition-colors ${base}`}
        >
          <Github className={icon} />
          Code
        </a>
      )}
    </div>
  );
};

// ================= Featured Project (large showcase) =================
const FeaturedProject: React.FC<{
  project: Project;
  onSelect: (p: Project) => void;
}> = ({ project, onSelect }) => {
  const gallery = getGallery(project);
  const { name, tagline } = splitTitle(project.title);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
      className="group relative grid lg:grid-cols-12 gap-0 rounded-[2rem] overflow-hidden border border-border bg-card shadow-[0_30px_60px_-30px_hsl(var(--primary)/0.35)] mb-8"
    >
      {/* Visual */}
      <div className="relative lg:col-span-7 p-5 sm:p-8 bg-gradient-to-br from-primary/15 via-secondary/10 to-transparent overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-64 h-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <ProjectScreensSwap
          images={gallery}
          name={name}
          imageClassName={project.imageClassName || "object-top"}
          onOpen={() => onSelect(project)}
        />

        {gallery.length > 1 && (
          <p className="relative mt-3 text-center text-[11px] text-muted-foreground">
            Drag or click a card to browse · click the front card to open
          </p>
        )}
      </div>

      {/* Content */}
      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Featured
          </span>
          <span className="text-xs text-muted-foreground">{project.duration}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
          {name}
        </h3>
        {tagline && (
          <p className="mt-1.5 text-sm sm:text-base font-medium text-primary-dark dark:text-primary-light">
            {tagline}
          </p>
        )}

        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        {project.features?.length > 0 && (
          <ul className="mt-5 space-y-2">
            {project.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px] text-foreground/80">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 stroke-[2.5]" />
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((t) => (
            <TechPill key={t}>{t}</TechPill>
          ))}
          {project.technologies.length > 6 && (
            <TechPill muted>+{project.technologies.length - 6}</TechPill>
          )}
        </div>

        <div className="mt-auto pt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
          >
            View Case Study
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <ProjectLinks project={project} size="md" />
        </div>
      </div>
    </motion.article>
  );
};

// ================= Grid Card =================
const ProjectCard: React.FC<{
  project: Project;
  number: number;
  onSelect: (p: Project) => void;
}> = ({ project, onSelect }) => {
  const gallery = getGallery(project);
  const { name, tagline } = splitTitle(project.title);
  const techPreview = project.technologies.slice(0, 3).join(" · ");
  const techMore = project.technologies.length - 3;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="group relative flex flex-col h-full rounded-3xl border border-border bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_28px_50px_-28px_hsl(var(--primary)/0.5)]"
    >
      {/* Preview stage — full, uncropped screenshot floating on a soft backdrop */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open ${name} case study`}
        className="relative block aspect-[16/11] overflow-hidden bg-gradient-to-br from-primary/[0.09] via-surface to-secondary/[0.12] text-left"
      >
        <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.12)_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <img
            src={gallery[0]}
            alt={project.title}
            loading="lazy"
            className="max-w-full max-h-full w-auto h-auto rounded-lg border border-border/60 shadow-[0_18px_40px_-16px_rgba(40,10,25,0.35)] transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-translate-y-1"
          />
        </div>
      </button>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {project.duration}
          <span className="mx-1.5 text-primary">•</span>
          {project.category === "web" ? "Web App" : "Mobile App"}
        </p>

        <h3
          onClick={() => onSelect(project)}
          className="mt-2 cursor-pointer text-xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-1"
        >
          {name}
        </h3>
        {tagline && (
          <p className="mt-0.5 text-sm font-medium text-primary-dark/80 dark:text-primary-light/80 line-clamp-1">
            {tagline}
          </p>
        )}

        <p className="mt-3 text-sm text-muted-foreground leading-6 line-clamp-2">
          {project.description}
        </p>

        <p className="mt-4 text-xs text-foreground/60 truncate">
          {techPreview}
          {techMore > 0 && <span className="text-muted-foreground"> · +{techMore}</span>}
        </p>

        {/* spacer keeps every footer aligned to the bottom */}
        <div className="flex-1" />

        <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors"
          >
            View case study
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-2">
            {hasLink(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${name} live`}
                title="Live site"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground/70 hover:bg-primary hover:border-primary hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {hasLink(project.githubUrl) && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} source code`}
                title="Source code"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground/70 hover:bg-foreground hover:border-foreground hover:text-background transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

// ================= Main Section =================
const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"all" | "web" | "mobile">("all");
  const navigate = useNavigate();
  const openProject = (p: Project) => navigate(`/projects/${getProjectSlug(p)}`);
  const [showAll, setShowAll] = useState(false);

  const filters = useMemo(
    () => [
      { id: "all" as const, label: "All", count: projects.length },
      { id: "web" as const, label: "Web Apps", count: projects.filter((p) => p.category === "web").length },
      { id: "mobile" as const, label: "Mobile", count: projects.filter((p) => p.category === "mobile").length },
    ],
    []
  );

  const stats = useMemo(
    () => [
      { value: projects.length, label: "Projects" },
      { value: projects.filter((p) => hasLink(p.liveUrl)).length, label: "Live in Production" },
      { value: new Set(projects.flatMap((p) => p.technologies)).size, label: "Technologies" },
    ],
    []
  );

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const [featured, ...rest] = filtered;
  const visibleRest = showAll ? rest : rest.slice(0, INITIAL_VISIBLE - 1);
  const hiddenCount = rest.length - visibleRest.length;

  return (
    <section id="projects" className="relative py-20 lg:py-28 bg-surface/60 dark:bg-surface overflow-hidden">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary/10 blur-[120px] rounded-full" />

      <div className="section-container max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-8 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span className="w-8 h-px bg-primary" />
              Selected Work
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground leading-[1.1]">
              Projects that turn <span className="gradient-text">ideas</span> into
              real products
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl">
              From AI-powered workflow builders to enterprise dashboards — a
              curated selection of the products I've designed and engineered.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card/80 backdrop-blur p-4 text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                  {s.value}
                  <span className="text-primary">+</span>
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-muted-foreground leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Filter segmented control */}
        <div className="flex justify-center lg:justify-start mb-10">
          <div className="inline-flex p-1.5 rounded-full border border-border bg-card/80 backdrop-blur shadow-sm">
            {filters.map((f) => {
              const active = activeCategory === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(f.id);
                    setShowAll(false);
                  }}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    active ? "text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-primary shadow-[0_8px_20px_-8px_hsl(var(--primary)/0.8)]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative inline-flex items-center gap-2">
                    {f.label}
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                        active ? "bg-white/25" : "bg-muted"
                      }`}
                    >
                      {f.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured */}
        <AnimatePresence mode="popLayout">
          {featured && (
            <FeaturedProject
              key={`featured-${featured.id}`}
              project={featured}
              onSelect={openProject}
            />
          )}
        </AnimatePresence>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleRest.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                number={i + 2}
                onSelect={openProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show more */}
        {rest.length > INITIAL_VISIBLE - 1 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {showAll ? "Show less" : `Show ${hiddenCount} more project${hiddenCount > 1 ? "s" : ""}`}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : "group-hover:translate-y-0.5"}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
