import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Github,
  Star,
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
      <div className="relative lg:col-span-7 p-5 sm:p-8 pb-6 sm:pb-8 flex flex-col justify-between bg-gradient-to-br from-primary/15 via-secondary/10 to-transparent overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-64 h-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <div className="relative flex-1 flex items-center justify-center">
          <ProjectScreensSwap
            images={gallery}
            name={name}
            imageClassName={project.imageClassName || "object-top"}
            onOpen={() => onSelect(project)}
          />
        </div>

        {gallery.length > 1 && (
          <p className="relative z-20 mt-4 text-center text-xs text-muted-foreground leading-relaxed">
            Drag or click a card to browse · click the front card to open
          </p>
        )}
      </div>

      {/* Content */}
      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider">
            <Star className="w-3 h-3 fill-current" />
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
  delay?: number;
  onSelect: (p: Project) => void;
}> = ({ project, onSelect, delay = 0 }) => {
  const gallery = getGallery(project);
  const { name, tagline } = splitTitle(project.title);
  const techMore = project.technologies.length - 3;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      role="link"
      tabIndex={0}
      aria-label={`Open ${name} case study`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => e.key === "Enter" && onSelect(project)}
      className="group relative flex flex-col h-full cursor-pointer rounded-3xl bg-white dark:bg-card border border-[#F3D2DF] dark:border-border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E68AA8] shadow-[0_10px_28px_-16px_rgba(230,138,168,0.25)] hover:shadow-[0_22px_44px_-18px_rgba(230,138,168,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {/* ---------- Clean Full-Bleed UI Preview ---------- */}
      {/* 2.2:1 matches the screenshots, so they show whole; other ratios sit on a blurred fill */}
      <div className="relative aspect-[2.2/1] w-full overflow-hidden bg-[#FFF5F9] dark:bg-surface-variant border-b border-[#F5D6E2]/70 dark:border-border">
        <img
          src={gallery[0]}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-50"
        />
        <div
          className="relative w-full h-full"
          style={
            project.cardImageScale
              ? { transform: `scale(${project.cardImageScale})` }
              : undefined
          }
        >
          <img
            src={gallery[0]}
            alt={project.title}
            loading="lazy"
            className={`w-full h-full ${
              project.cardImageFit === "cover" ? "object-cover object-center" : "object-contain"
            } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        </div>

        {/* Subtle bottom scrim on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2E1522]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Hover View Pill */}
        <div className="pointer-events-none absolute bottom-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E68AA8] text-white text-[11px] font-semibold shadow-md">
            View Project
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* ---------- Card Body ---------- */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug tracking-tight group-hover:text-primary transition-colors line-clamp-1">
          {name}
        </h3>
        {tagline && (
          <p className="mt-0.5 text-xs font-medium text-[#C76485] dark:text-pink-300 line-clamp-1">
            {tagline}
          </p>
        )}

        <p className="mt-2.5 text-xs sm:text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Soft Pastel Tech Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full bg-[#FFF4F8] dark:bg-pink-500/10 text-[#B54D72] dark:text-pink-200 border border-[#F5D6E2]/80 dark:border-pink-500/20 text-[11px] font-medium"
            >
              {tech}
            </span>
          ))}
          {techMore > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[11px] font-medium">
              +{techMore}
            </span>
          )}
        </div>

        <div className="flex-1" />

        {/* Clean Footer */}
        <div className="mt-4 pt-3.5 border-t border-[#F5D6E2]/70 dark:border-border flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B54D72] dark:text-pink-300 group-hover:text-[#9C3B5E] transition-colors">
            Case Study
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {hasLink(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Visit ${name} live`}
                title="Live site"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E68AA8] hover:bg-[#DC7A9A] text-white text-[11px] font-semibold transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Live
              </a>
            )}
            {hasLink(project.githubUrl) && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${name} source code`}
                title="Source code"
                className="w-7 h-7 rounded-full bg-[#FCE7F0] dark:bg-pink-500/15 text-[#B54D72] dark:text-pink-200 hover:bg-[#E68AA8] hover:text-white flex items-center justify-center transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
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
  const moreRef = useRef<HTMLDivElement>(null);
  const anchorTop = useRef<number | null>(null);

  // Keep the button under the cursor when collapsing, so the page never "jumps away".
  useLayoutEffect(() => {
    if (anchorTop.current === null || !moreRef.current) return;
    const diff = moreRef.current.getBoundingClientRect().top - anchorTop.current;
    anchorTop.current = null;
    if (diff) window.scrollBy({ top: diff, behavior: "instant" as ScrollBehavior });
  }, [showAll]);

  const toggleShowAll = () => {
    if (showAll && moreRef.current) anchorTop.current = moreRef.current.getBoundingClientRect().top;
    setShowAll((v) => !v);
  };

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
  const shownCount = (featured ? 1 : 0) + visibleRest.length;
  const initialCount = INITIAL_VISIBLE - 1;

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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRest.map((project, i) => (
            <ProjectCard
              key={`${activeCategory}-${project.id}`}
              project={project}
              number={i + 2}
              // newly revealed cards cascade in; the first batch staggers lightly
              delay={i >= initialCount ? (i - initialCount) * 0.08 : (i % 3) * 0.06}
              onSelect={openProject}
            />
          ))}
        </div>

        {/* Show more */}
        {rest.length > initialCount && (
          <div ref={moreRef} className="mt-14 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={toggleShowAll}
              aria-expanded={showAll}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full border border-border bg-card shadow-sm text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/40 hover:shadow-[0_14px_30px_-14px_hsl(var(--primary)/0.6)]"
            >
              {showAll ? "Show fewer projects" : `Show ${hiddenCount} more project${hiddenCount > 1 ? "s" : ""}`}
              <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
              </span>
            </button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="tabular-nums">
                Showing <span className="font-semibold text-foreground">{shownCount}</span> of {filtered.length}
              </span>
              <span className="w-24 h-1 rounded-full bg-border overflow-hidden">
                <span
                  className="block h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${(shownCount / filtered.length) * 100}%` }}
                />
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
