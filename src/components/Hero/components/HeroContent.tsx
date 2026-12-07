// components/Hero/HeroContent.tsx
import React, { useEffect, useState } from "react";
import { AnimatePresence, Variants, motion } from "framer-motion";
import { ArrowRight, Download, Eye } from "lucide-react";
import { ActionButton } from "./ActionButton";
import { CvPreviewModal, CV_DOWNLOAD_URL } from "./CvPreviewModal";
import ContactIconBar from "./ContactIconBar";
import { projects } from "@/data/projects";

const ROTATING_WORDS = [
  "scalable web apps",
  "AI-powered interfaces",
  "pixel-perfect UIs",
  "enterprise dashboards",
];

const STATS = [
  { value: "2+", label: "Years of\nexperience" },
  { value: `${projects.length}+`, label: "Projects\ndelivered" },
  {
    value: `${projects.filter((p) => p.liveUrl && p.liveUrl !== "#").length}`,
    label: "Products live\nin production",
  },
];

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface HeroContentProps {
  scrollToSection: (sectionId: string) => void;
  coreTechs: string[];
}

const RotatingWord: React.FC = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ROTATING_WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-grid align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROTATING_WORDS[i]}
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-text whitespace-nowrap"
        >
          {ROTATING_WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const HeroContent: React.FC<HeroContentProps> = ({
  scrollToSection,
  coreTechs,
}) => {
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false);

  return (
    <motion.div
      className="text-center lg:text-left order-2 lg:order-1"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
    >
      {/* Name */}
      <motion.h1
        variants={item}
        className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-[-0.03em] leading-[1.02] text-foreground"
      >
        Yumna{" "}
        <span className="relative inline-block">
          <span className="gradient-text">Ataba</span>
          {/* hand-drawn underline */}
          <svg
            viewBox="0 0 220 14"
            className="absolute -bottom-2 left-0 w-full h-3 text-primary/60"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M2 10 C 50 2, 120 2, 218 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
            />
          </svg>
        </span>
      </motion.h1>

      {/* Role + rotating value proposition */}
      <motion.p
        variants={item}
        className="mt-6 text-xl sm:text-2xl font-semibold text-foreground/90 leading-snug"
      >
        Frontend Engineer building
        <br className="hidden sm:block" /> <RotatingWord />
      </motion.p>

      <motion.p
        variants={item}
        className="mt-5 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-7"
      >
        2+ years crafting responsive, high-performance products with React,
        TypeScript and Next.js. Currently building at{" "}
        <a
          href="https://reemlink.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground underline decoration-primary/50 decoration-2 underline-offset-4 hover:decoration-primary transition-colors"
        >
          Reem Link Software
        </a>
        .
      </motion.p>

      {/* CTAs */}
      <motion.div
        variants={item}
        className="mt-8 flex flex-wrap items-center gap-3 justify-center lg:justify-start"
      >
        <ActionButton
          label="View My Work"
          onClick={() => scrollToSection("projects")}
          icon={ArrowRight}
          variant="primary"
        />
        {/* Split CV button: download + preview */}
        <div className="inline-flex items-center rounded-full border border-border bg-card shadow-sm overflow-hidden">
          <a
            href={CV_DOWNLOAD_URL}
            target={CV_DOWNLOAD_URL.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 pl-5 pr-4 py-2.5 text-sm font-semibold text-foreground hover:text-primary transition-colors"
          >
            Download CV
            <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <span className="w-px h-5 bg-border" />
          <button
            type="button"
            onClick={() => setIsCvPreviewOpen(true)}
            aria-label="Preview CV"
            title="Preview CV"
            className="px-3.5 py-2.5 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.dl
        variants={item}
        className="mt-10 flex items-stretch justify-center lg:justify-start divide-x divide-border"
      >
        {STATS.map((s) => (
          <div key={s.label} className="px-5 first:pl-0 last:pr-0 sm:px-7">
            <dt className="sr-only">{s.label.replace("\n", " ")}</dt>
            <dd className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums tracking-tight">
              {s.value}
            </dd>
            <dd className="mt-1 text-[11px] sm:text-xs text-muted-foreground leading-tight whitespace-pre-line text-left">
              {s.label}
            </dd>
          </div>
        ))}
      </motion.dl>

      {/* Socials */}
      <motion.div variants={item} className="mt-10 pt-8 border-t border-border/70">
        <ContactIconBar />
      </motion.div>

      <CvPreviewModal open={isCvPreviewOpen} onOpenChange={setIsCvPreviewOpen} />
    </motion.div>
  );
};

export default HeroContent;
