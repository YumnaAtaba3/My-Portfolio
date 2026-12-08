import React, { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence, PanInfo, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Github,
  Maximize2,
  Moon,
  Sun,
  X,
} from "lucide-react";
import {
  Project,
  getProjectBySlug,
  getProjectSlug,
  projects,
} from "@/data/projects";
import { useTheme } from "@/components/ThemeProvider";
import ProjectScreensSwap from "@/components/CardSwap/ProjectScreensSwap";
import LivePreview from "@/components/LivePreview";

// ================= Helpers =================
const hasLink = (url?: string) => !!url && url !== "#";
const pad = (n: number) => String(n).padStart(2, "0");
const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(" — ");
  return { name, tagline: rest.join(" — ") };
};
const getGallery = (p: Project) =>
  p.images && p.images.length > 0 ? p.images : [p.image];

const SWIPE_THRESHOLD = 60;

// ================= Lightbox =================
const Lightbox: React.FC<{
  images: string[];
  index: number | null;
  title: string;
  onClose: () => void;
  onChange: (i: number) => void;
}> = ({ images, index, title, onClose, onChange }) => {
  const open = index !== null;

  const prev = useCallback(
    () => index !== null && onChange((index - 1 + images.length) % images.length),
    [index, images.length, onChange]
  );
  const next = useCallback(
    () => index !== null && onChange((index + 1) % images.length),
    [index, images.length, onChange]
  );
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) next();
    else if (info.offset.x > SWIPE_THRESHOLD) prev();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, prev, next]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshots`}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white/80 text-sm">
            <span className="font-medium">
              {title} · {index! + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center px-4 pb-6 min-h-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={images[index!]}
                alt={`${title} screen ${index! + 1}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                drag={images.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                draggable={false}
                className="max-h-full max-w-full object-contain rounded-xl shadow-2xl cursor-grab active:cursor-grabbing select-none"
              />
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous"
                  className="absolute left-4 w-12 h-12 rounded-full bg-white/10 hover:bg-primary text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next"
                  className="absolute right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-primary text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div
              className="flex justify-center gap-2 px-4 pb-5 overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onChange(i)}
                  aria-label={`Show screen ${i + 1}`}
                  className={`shrink-0 w-20 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                    i === index
                      ? "border-primary opacity-100"
                      : "border-transparent opacity-40 hover:opacity-80"
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ================= Top row (floating, no bar) =================
const TopRow: React.FC<{ index: number; prev: Project; next: Project }> = ({
  index,
  prev,
  next,
}) => {
  const { theme, toggleTheme } = useTheme();
  const arrow =
    "w-8 h-8 rounded-full flex items-center justify-center text-foreground/70 hover:bg-primary hover:text-white transition-colors";

  return (
    <header className="shrink-0 h-16 [@media(max-height:860px)]:h-14 section-container max-w-7xl w-full flex items-center justify-between">
      <Link
        to="/#projects"
        className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to projects
      </Link>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 p-1 rounded-full border border-border bg-card/70 backdrop-blur">
          <Link to={`/projects/${getProjectSlug(prev)}`} aria-label="Previous project" title={splitTitle(prev.title).name} className={arrow}>
            <ChevronLeft className="w-4 h-4" />
          </Link>
          <span className="px-1.5 text-xs font-semibold tabular-nums text-foreground">
            {pad(index + 1)}
            <span className="text-muted-foreground font-normal"> / {pad(projects.length)}</span>
          </span>
          <Link to={`/projects/${getProjectSlug(next)}`} aria-label="Next project" title={splitTitle(next.title).name} className={arrow}>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="w-10 h-10 rounded-full border border-border bg-card/70 backdrop-blur flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-colors"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};

// ================= Page =================
type TabId = "challenge" | "solution" | "outcome" | "features";

const ProjectCaseStudy: React.FC = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [tab, setTab] = useState<TabId>("challenge");
  const [view, setView] = useState<"live" | "screens">("live");

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setLightbox(null);
    setTab("challenge");
    setView("live");
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${splitTitle(project.title).name} — Case Study | Yumna Ataba`;
    }
    return () => {
      document.title = "Yumna Ataba";
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const { name, tagline } = splitTitle(project.title);
  const gallery = getGallery(project);
  const showLive = hasLink(project.liveUrl) && view === "live";
  const index = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];
  const nextName = splitTitle(nextProject.title);

  const tabs = [
    { id: "challenge" as const, label: "Challenge", text: project.challenge },
    { id: "solution" as const, label: "Solution", text: project.solution },
    { id: "outcome" as const, label: "Outcome", text: project.outcome },
    { id: "features" as const, label: "Features", text: project.features?.length ? "x" : "" },
  ].filter((t) => t.text);
  const activeTab = tabs.find((t) => t.id === tab) ?? tabs[0];

  return (
    <div className="relative min-h-screen lg:h-screen flex flex-col bg-background text-foreground lg:overflow-hidden">
      <TopRow index={index} prev={prevProject} next={nextProject} />

      <main className="flex-1 min-h-0 section-container max-w-7xl w-full pb-6 [@media(max-height:860px)]:pb-4 grid lg:grid-cols-[1.45fr_1fr] lg:grid-rows-[minmax(0,1fr)] gap-6 lg:gap-12">
        {/* ============ Left: screens ============ */}
        <motion.section
          key={`screens-${project.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-h-[360px] lg:min-h-0"
        >
          <div className="relative h-full flex flex-col rounded-[2rem] overflow-hidden bg-gradient-to-br from-[hsl(var(--primary-light)/0.55)] via-[hsl(var(--secondary-light)/0.45)] to-[hsl(var(--accent-light)/0.5)] dark:from-primary/20 dark:via-secondary/10 dark:to-accent/15">
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/60 dark:bg-white/5 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] dark:[background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

            <div className="relative flex-1 min-h-[300px]">
              {showLive ? (
                <div className="absolute inset-4 sm:inset-6">
                  <LivePreview key={project.id} url={project.liveUrl} title={name} />
                </div>
              ) : gallery.length > 1 ? (
                <div className="absolute inset-4">
                  <ProjectScreensSwap
                    key={project.id}
                    images={gallery}
                    name={name}
                    width={720}
                    onOpen={setLightbox}
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setLightbox(0)}
                  aria-label="View full screen"
                  className="absolute inset-8 flex items-center justify-center cursor-zoom-in"
                >
                  <img
                    src={gallery[0]}
                    alt={`${name} screen`}
                    className="max-w-full max-h-full rounded-xl ring-1 ring-black/5 shadow-[0_40px_80px_-30px_rgba(90,20,50,0.45)]"
                  />
                </button>
              )}
            </div>

            <div className="relative shrink-0 flex items-center justify-between gap-3 px-6 pb-5">
              {hasLink(project.liveUrl) ? (
                <div className="inline-flex p-1 rounded-full bg-background/70 backdrop-blur">
                  {([
                    ["live", "Live site"],
                    ["screens", `Screenshots (${gallery.length})`],
                  ] as const).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setView(id)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        view === id ? "text-white" : "text-foreground/70 hover:text-foreground"
                      }`}
                    >
                      {view === id && (
                        <motion.span
                          layoutId="stage-view-pill"
                          className="absolute inset-0 rounded-full bg-primary"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative inline-flex items-center gap-1.5">
                        {id === "live" && (
                          <span className={`w-1.5 h-1.5 rounded-full ${view === id ? "bg-white" : "bg-emerald-500"}`} />
                        )}
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
              <span className="text-xs text-foreground/60">
                <span className="font-semibold text-foreground tabular-nums">{pad(gallery.length)}</span>{" "}
                {gallery.length > 1 ? "screens · drag or click to browse" : "screen"}
              </span>
              )}
              {!showLive && (
              <button
                type="button"
                onClick={() => setLightbox(0)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur text-xs font-semibold text-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Full screen
              </button>
              )}
            </div>
          </div>
        </motion.section>

        {/* ============ Right: story ============ */}
        <motion.section
          key={`details-${project.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-col min-h-0"
        >
          <div className="flex-1 min-h-0 overflow-hidden flex flex-col justify-center">
            <div className="py-2">
              {/* Eyebrow */}
              <div className="flex items-center gap-2.5 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary-dark dark:text-primary-light font-semibold">
                  {project.category === "web" ? "Web Application" : "Mobile Application"}
                </span>
                <span className="text-muted-foreground">{project.duration}</span>
              </div>

              {/* Title */}
              <h1 className="mt-3 [@media(max-height:860px)]:mt-2 text-[1.75rem] xl:text-[2.1rem] [@media(max-height:860px)]:text-2xl font-extrabold tracking-[-0.02em] leading-[1.1] line-clamp-2">
                {name}
              </h1>
              {tagline && (
                <p className="mt-1 text-sm xl:text-[15px] text-primary-dark dark:text-primary-light font-medium leading-snug">
                  {tagline}
                </p>
              )}
              <p className="mt-3 [@media(max-height:860px)]:mt-2 text-[13px] text-foreground/75 leading-relaxed line-clamp-3 [@media(max-height:860px)]:line-clamp-2">
                {project.description}
              </p>

              {/* Facts */}
              <dl className="mt-4 [@media(max-height:860px)]:mt-3 grid grid-cols-[64px_1fr] gap-x-3 gap-y-2.5 [@media(max-height:860px)]:gap-y-2 text-[13px] border-y border-border py-3 [@media(max-height:860px)]:py-2.5">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="font-medium">{project.role}</dd>
                <dt className="text-muted-foreground pt-0.5">Stack</dt>
                <dd className="flex flex-wrap gap-1.5 max-h-[52px] overflow-hidden">
                  {project.technologies.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-surface-variant text-[11px] font-medium text-foreground/80">
                      {t}
                    </span>
                  ))}
                </dd>
              </dl>

              {/* Tabs */}
              <div className="mt-4 [@media(max-height:860px)]:mt-3 flex gap-5 border-b border-border">
                {tabs.map((t) => {
                  const active = activeTab?.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`relative pb-2 text-[13px] font-semibold transition-colors ${
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t.label}
                      {active && (
                        <motion.span
                          layoutId="case-tab-underline"
                          className="absolute left-0 right-0 -bottom-px h-0.5 rounded-full bg-primary"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 [@media(max-height:860px)]:mt-2 min-h-[72px] [@media(max-height:860px)]:min-h-[60px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab?.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {activeTab?.id === "features" ? (
                      <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                        {project.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-[13px] text-foreground/80 leading-snug">
                            <Check className="w-4 h-4 mt-px text-primary shrink-0 stroke-[2.5]" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[13px] text-foreground/80 leading-relaxed">{activeTab?.text}</p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Actions */}
              {(hasLink(project.liveUrl) || hasLink(project.githubUrl)) && (
                <div className="mt-4 [@media(max-height:860px)]:mt-3 flex flex-wrap gap-2">
                  {hasLink(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-[13px] font-semibold shadow-[0_10px_24px_-10px_hsl(var(--primary)/0.8)] hover:bg-primary-dark transition-colors"
                    >
                      Visit live site
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {hasLink(project.githubUrl) && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-[13px] font-semibold hover:border-primary hover:text-primary transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Source code
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Next project — image-backed teaser */}
          <Link
            to={`/projects/${getProjectSlug(nextProject)}`}
            className="group relative shrink-0 mt-4 [@media(max-height:860px)]:mt-3 h-[84px] [@media(max-height:860px)]:h-[68px] rounded-2xl overflow-hidden ring-1 ring-border hover:ring-primary/50 transition-shadow hover:shadow-[0_18px_36px_-18px_hsl(var(--primary)/0.6)]"
          >
            <img
              src={nextProject.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-[#1c0d15]/95 via-[#1c0d15]/75 to-[#1c0d15]/30" />
            <span className="relative h-full flex items-center justify-between gap-4 px-5">
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[hsl(var(--primary-light))]">
                  <span className="w-5 h-px bg-current" />
                  Next project
                </span>
                <span className="mt-1 block text-base font-bold text-white truncate">
                  {nextName.name}
                </span>
                {nextName.tagline && (
                  <span className="block text-[11px] text-white/60 truncate">{nextName.tagline}</span>
                )}
              </span>
              <span className="w-10 h-10 rounded-full bg-white/10 backdrop-blur ring-1 ring-white/25 text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:ring-primary">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </motion.section>
      </main>

      <Lightbox
        images={gallery}
        index={lightbox}
        title={name}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
    </div>
  );
};

export default ProjectCaseStudy;
