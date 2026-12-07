import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  AnimatePresence,
  PanInfo,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Maximize2,
  Moon,
  Rocket,
  Sun,
  Target,
  User,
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

// ================= Helpers =================
const hasLink = (url?: string) => !!url && url !== "#";
const pad = (n: number) => String(n).padStart(2, "0");
const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(" — ");
  return { name, tagline: rest.join(" — ") };
};
const getGallery = (p: Project) =>
  p.images && p.images.length > 0 ? p.images : [p.image];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "solution", label: "Solution" },
  { id: "outcome", label: "Outcome" },
  { id: "features", label: "Key Features" },
  { id: "gallery", label: "Screens" },
  { id: "stack", label: "Tech Stack" },
];

// ================= Browser frame =================
const BrowserFrame: React.FC<{
  label: string;
  children: React.ReactNode;
  className?: string;
}> = ({ label, children, className = "" }) => (
  <div
    className={`rounded-2xl overflow-hidden border border-border bg-background shadow-[0_40px_80px_-30px_hsl(var(--primary)/0.45)] ${className}`}
  >
    <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface-variant/70">
      <div className="flex gap-1.5 shrink-0">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="mx-auto max-w-sm truncate rounded-md bg-background/80 border border-border px-3 py-1 text-center text-xs text-muted-foreground">
          {label}
        </div>
      </div>
      <div className="w-12 shrink-0" />
    </div>
    {children}
  </div>
);

// ================= Smart (uncropped) image =================
/** Shows the full screenshot (object-contain) over a blurred copy of itself,
 *  so nothing is ever cropped and letterbox space still looks intentional. */
const SmartImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}> = ({ src, alt, className = "aspect-[16/10]", loading = "lazy" }) => (
  <div className={`relative overflow-hidden bg-surface-variant ${className}`}>
    <img
      src={src}
      alt=""
      aria-hidden
      loading={loading}
      className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-50 dark:opacity-35"
    />
    <img
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
      className="relative w-full h-full object-contain select-none"
    />
  </div>
);

const SWIPE_THRESHOLD = 60;
const swipeVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -60 }),
};

// ================= Hero showcase (3D scroll tilt + stacked screens) =================
const HeroShowcase: React.FC<{
  images: string[];
  name: string;
  label: string;
  onOpen: (i: number) => void;
}> = ({ images, name, label, onOpen }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.2"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const sideX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const leftX = useTransform(sideX, (v) => `${-8 - v * 4}%`);
  const rightX = useTransform(sideX, (v) => `${8 + v * 4}%`);

  const side = [images[1], images[2]].filter(Boolean);

  return (
    <div ref={ref} className="relative mt-16" style={{ perspective: 1400 }}>
      {/* Glow under the device */}
      <div className="absolute inset-x-10 bottom-0 h-1/2 bg-primary/25 blur-[90px] rounded-full pointer-events-none" />

      {/* Peeking side screens */}
      {side.map((src, i) => (
        <motion.button
          key={i}
          type="button"
          onClick={() => onOpen(i + 1)}
          aria-label={`Open screen ${i + 2}`}
          style={{ x: i === 0 ? leftX : rightX }}
          className={`hidden md:block absolute top-[10%] w-[46%] rounded-xl overflow-hidden border border-border shadow-2xl opacity-70 hover:opacity-100 transition-opacity ${
            i === 0 ? "left-0 -rotate-[5deg]" : "right-0 rotate-[5deg]"
          }`}
        >
          <SmartImage src={src} alt={`${name} screen ${i + 2}`} />
        </motion.button>
      ))}

      {/* Main tilted screen */}
      <motion.div
        style={{ rotateX, scale, transformOrigin: "50% 0%" }}
        className="relative z-10 mx-auto md:w-[86%]"
      >
        <button
          type="button"
          onClick={() => onOpen(0)}
          className="group block w-full text-left"
          aria-label="Open screenshot"
        >
          <BrowserFrame label={label}>
            <div className="relative">
              <SmartImage
                src={images[0]}
                alt={`${name} main screen`}
                loading="eager"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                <Maximize2 className="w-3.5 h-3.5" />
                Full screen
              </span>
            </div>
          </BrowserFrame>
        </button>
      </motion.div>
    </div>
  );
};

// ================= Interactive gallery viewer =================
const GalleryViewer: React.FC<{
  images: string[];
  name: string;
  onExpand: (i: number) => void;
}> = ({ images, name, onExpand }) => {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const stripRef = useRef<HTMLDivElement>(null);
  const multi = images.length > 1;

  const go = useCallback(
    (next: number) =>
      setState(([cur]) => {
        const n = (next + images.length) % images.length;
        return [n, n > cur || (cur === images.length - 1 && n === 0) ? 1 : -1];
      }),
    [images.length]
  );

  // Keep the active thumbnail centred in the strip (without scrolling the page)
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (strip && thumb) {
      strip.scrollTo({
        left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [index]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) go(index + 1);
    else if (info.offset.x > SWIPE_THRESHOLD) go(index - 1);
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "Enter") onExpand(index);
      }}
      className="rounded-3xl border border-border bg-card p-3 sm:p-4 outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {/* Stage */}
      <div className="group relative rounded-2xl overflow-hidden border border-border">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            variants={swipeVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            drag={multi ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
            onDoubleClick={() => onExpand(index)}
            className={multi ? "cursor-grab active:cursor-grabbing" : ""}
          >
            <SmartImage src={images[index]} alt={`${name} screen ${index + 1}`} />
          </motion.div>
        </AnimatePresence>

        {/* Top overlay */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-semibold tabular-nums">
            Screen {pad(index + 1)}
            <span className="text-muted-foreground"> / {pad(images.length)}</span>
          </span>
          <button
            type="button"
            onClick={() => onExpand(index)}
            aria-label="View full screen"
            className="pointer-events-auto w-9 h-9 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {multi && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous screen"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/90 backdrop-blur shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next screen"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/90 backdrop-blur shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {multi && (
        <>
          {/* Story-style progress */}
          <div className="flex gap-1.5 mt-4 px-1">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to screen ${i + 1}`}
                className="flex-1 h-1 rounded-full bg-border overflow-hidden"
              >
                <span
                  className={`block h-full rounded-full bg-primary transition-all duration-500 ${
                    i <= index ? "w-full" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Filmstrip */}
          <div
            ref={stripRef}
            className="relative flex gap-3 mt-4 overflow-x-auto pb-1 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show screen ${i + 1}`}
                className={`relative shrink-0 w-28 sm:w-36 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  i === index
                    ? "border-primary shadow-[0_8px_20px_-8px_hsl(var(--primary)/0.7)]"
                    : "border-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <SmartImage src={src} alt="" />
                <span className="absolute bottom-1 left-1 px-1.5 rounded bg-black/60 text-[10px] font-semibold text-white tabular-nums">
                  {pad(i + 1)}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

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

// ================= Top bar =================
const TopBar: React.FC<{ name: string }> = ({ name }) => {
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="section-container max-w-6xl h-16 flex items-center justify-between gap-4">
        <Link
          to="/#projects"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          </span>
          <span className="hidden sm:inline">All Projects</span>
        </Link>

        <span className="text-sm font-bold text-foreground truncate">
          {name}
          <span className="text-muted-foreground font-medium"> · Case Study</span>
        </span>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
      />
    </header>
  );
};

// ================= Table of contents =================
const TableOfContents: React.FC<{ ids: string[] }> = ({ ids }) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return (
    <nav className="sticky top-28" aria-label="Case study sections">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
        On this page
      </p>
      <ul className="space-y-1 border-l border-border">
        {SECTIONS.filter((s) => ids.includes(s.id)).map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(s.id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`block -ml-px pl-4 py-1.5 text-sm border-l-2 transition-colors ${
                active === s.id
                  ? "border-primary text-primary font-semibold"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

// ================= Section wrapper =================
const Section: React.FC<{
  id: string;
  number?: string;
  eyebrow: string;
  title?: string;
  children: React.ReactNode;
}> = ({ id, number, eyebrow, title, children }) => (
  <motion.section id={id} {...fadeUp} className="scroll-mt-28">
    <div className="flex items-center gap-3 mb-4">
      {number && (
        <span className="text-xs font-bold tabular-nums text-primary">{number}</span>
      )}
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {eyebrow}
      </span>
      <span className="flex-1 h-px bg-border" />
    </div>
    {title && (
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight mb-5">
        {title}
      </h2>
    )}
    {children}
  </motion.section>
);

// ================= Page =================
const ProjectCaseStudy: React.FC = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setLightbox(null);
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
  const index = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const story = [
    { id: "challenge", label: "The Challenge", text: project.challenge, Icon: Target },
    { id: "solution", label: "The Solution", text: project.solution, Icon: Lightbulb },
    { id: "outcome", label: "The Outcome", text: project.outcome, Icon: Rocket },
  ].filter((s) => s.text);

  const sectionIds = [
    "overview",
    ...story.map((s) => s.id),
    ...(project.features?.length ? ["features"] : []),
    "gallery",
    "stack",
  ];

  const meta = [
    { label: "Role", value: project.role, Icon: User },
    { label: "Timeline", value: project.duration, Icon: Calendar },
    {
      label: "Platform",
      value: project.category === "web" ? "Web Application" : "Mobile Application",
      Icon: Layers,
    },
    { label: "Stack", value: `${project.technologies.length} technologies`, Icon: Code2 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar name={name} />

      {/* ============ HERO ============ */}
      <section className="relative pt-32 pb-16 lg:pt-40 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-primary/15 blur-[120px]" />

        <div className="section-container max-w-6xl relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                Case Study {pad(index + 1)}
              </span>
              <span className="px-3 py-1 rounded-full border border-border text-xs font-medium text-muted-foreground">
                {project.duration}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02]">
              {name}
            </h1>
            {tagline && (
              <p className="mt-4 text-xl sm:text-2xl font-medium gradient-text inline-block">
                {tagline}
              </p>
            )}
            <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {hasLink(project.liveUrl) && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold shadow-[0_12px_28px_-10px_hsl(var(--primary)/0.8)] hover:bg-primary-dark transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Live Site
                </a>
              )}
              {hasLink(project.githubUrl) && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
              <button
                type="button"
                onClick={() => setLightbox(0)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                View {gallery.length > 1 ? `${gallery.length} Screens` : "Screen"}
              </button>
            </div>
          </motion.div>

          {/* Meta strip */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-border bg-card/70 backdrop-blur divide-x divide-y lg:divide-y-0 divide-border overflow-hidden"
          >
            {meta.map(({ label, value, Icon }) => (
              <div key={label} className="p-5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  {label}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-foreground leading-snug">
                  {value}
                </dd>
              </div>
            ))}
          </motion.dl>

          {/* Hero showcase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {gallery.length > 1 ? (
              <div className="relative mt-14 mx-auto max-w-4xl">
                <div className="absolute inset-x-10 bottom-0 h-1/2 bg-primary/20 blur-[90px] rounded-full pointer-events-none" />
                <ProjectScreensSwap
                  images={gallery}
                  name={name}
                  width={720}
                  imageClassName={project.imageClassName || "object-top"}
                  onOpen={setLightbox}
                />
                <p className="relative mt-2 text-center text-xs text-muted-foreground">
                  Drag or click to flip through screens · click the front card for full screen
                </p>
              </div>
            ) : (
              <HeroShowcase
                images={gallery}
                name={name}
                label={
                  hasLink(project.liveUrl)
                    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                    : name
                }
                onOpen={setLightbox}
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* ============ BODY ============ */}
      <div className="section-container max-w-6xl pb-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <aside className="hidden lg:block lg:col-span-3">
            <TableOfContents ids={sectionIds} />
          </aside>

          <div className="lg:col-span-9 space-y-20">
            {/* Overview */}
            <Section id="overview" eyebrow="Overview" title="Project at a glance">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </Section>

            {/* Story */}
            {story.map(({ id, label, text, Icon }, i) => (
              <Section key={id} id={id} number={pad(i + 1)} eyebrow={label}>
                <div className="relative rounded-3xl border border-border bg-card p-7 sm:p-9 overflow-hidden">
                  <span className="absolute -right-2 -top-6 text-[9rem] leading-none font-black text-primary/[0.06] select-none">
                    {pad(i + 1)}
                  </span>
                  <div className="relative flex flex-col sm:flex-row gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                      {text}
                    </p>
                  </div>
                </div>
              </Section>
            ))}

            {/* Features */}
            {project.features?.length > 0 && (
              <Section id="features" eyebrow="Key Features" title="What makes it stand out">
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((f, i) => (
                    <motion.div
                      key={f}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className="group flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:-translate-y-0.5 transition-all"
                    >
                      <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-foreground/90 leading-relaxed pt-1">
                        {f}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </Section>
            )}

            {/* Gallery */}
            <Section id="gallery" eyebrow="Screens" title="Inside the product">
              <GalleryViewer images={gallery} name={name} onExpand={setLightbox} />
              {gallery.length > 1 && (
                <p className="mt-3 text-xs text-muted-foreground text-center">
                  Swipe, use ← → keys, or double-click to view full screen
                </p>
              )}
            </Section>

            {/* Stack */}
            <Section id="stack" eyebrow="Tech Stack" title="Built with">
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-4 py-2 rounded-xl border border-border bg-card text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </div>

      {/* ============ NEXT / PREV ============ */}
      <section className="border-t border-border bg-surface">
        <div className="section-container max-w-6xl py-14 grid sm:grid-cols-2 gap-5">
          {[
            { p: prevProject, dir: "Previous", Icon: ArrowLeft },
            { p: nextProject, dir: "Next", Icon: ArrowRight },
          ].map(({ p, dir, Icon }) => {
            const t = splitTitle(p.title);
            return (
              <Link
                key={dir}
                to={`/projects/${getProjectSlug(p)}`}
                className={`group relative flex items-center gap-5 p-4 rounded-3xl border border-border bg-card hover:border-primary/40 hover:shadow-[0_20px_40px_-24px_hsl(var(--primary)/0.5)] transition-all ${
                  dir === "Next" ? "sm:flex-row-reverse sm:text-right" : ""
                }`}
              >
                <div className="w-28 sm:w-36 aspect-[16/10] rounded-xl overflow-hidden bg-surface-variant shrink-0">
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className={`w-full h-full object-cover ${p.imageClassName || "object-top"} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
                <div className="min-w-0">
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-primary ${dir === "Next" ? "sm:flex-row-reverse" : ""}`}>
                    <Icon className="w-3.5 h-3.5" />
                    {dir} Project
                  </span>
                  <p className="mt-1 text-lg font-bold text-foreground truncate group-hover:text-primary transition-colors">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">{t.tagline}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="section-container max-w-6xl pb-14 flex justify-center">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
          >
            Back to all projects
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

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
