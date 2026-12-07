import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  Award,
  Check,
} from "lucide-react";
import { experiences } from "@/data/experiences";
import { Certificate } from "./components/types";

const certificates: Certificate[] = [
  {
    name: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta (via Coursera)",
    year: 2025,
    url: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
  },
  {
    name: "IBM Front-End Development Certificate",
    issuer: "IBM",
    year: 2024,
    url: "https://www.coursera.org/professional-certificates/ibm-frontend-developer",
  },
];

const Experience: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = experiences[activeIndex];

  return (
    <section
      id="experience"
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
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Experience &amp; <span className="text-primary">Certifications</span>
          </h2>
        </motion.div>

        {/* Interactive Master-Detail Experience Panel */}
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: Compact Role Selector */}
          <div className="lg:col-span-4 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {experiences.map((exp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative text-left px-4 py-3 rounded-2xl transition-all duration-300 shrink-0 lg:shrink border ${
                    isActive
                      ? "border-[#EAA5C0] bg-[#FFF5F9] dark:bg-pink-500/15 shadow-sm"
                      : "border-transparent hover:bg-[#FFF8FB] dark:hover:bg-card/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeExperienceBar"
                      className="hidden lg:block absolute left-0 top-2.5 bottom-2.5 w-1 rounded-full bg-[#E68AA8]"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-bold transition-colors ${
                        isActive
                          ? "text-[#B54D72] dark:text-pink-200"
                          : "text-foreground"
                      }`}
                    >
                      {exp.company}
                    </span>
                    {idx === 0 && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#E68AA8] text-white">
                        Now
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {exp.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground/75 mt-0.5">
                    {exp.period}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Compact, Layered Active Role Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="rounded-3xl overflow-hidden bg-white dark:bg-card border border-[#F3D2DF] dark:border-border shadow-[0_14px_34px_-14px_rgba(230,138,168,0.22)]"
              >
                {/* Soft Rose Header Band */}
                <div className="px-5 py-4 sm:px-6 bg-[#FFF5F9] dark:bg-pink-500/10 border-b border-[#F5D6E2]/80 dark:border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E68AA8] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-foreground leading-tight">
                        {activeExp.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#C76485] dark:text-pink-300">
                        {activeExp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] font-medium">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-card text-[#8C4A62] dark:text-pink-200 border border-[#F5D6E2] dark:border-border">
                      <Calendar className="w-3 h-3 text-[#E68AA8]" />
                      {activeExp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-card text-[#8C4A62] dark:text-pink-200 border border-[#F5D6E2] dark:border-border">
                      <MapPin className="w-3 h-3 text-[#E68AA8]" />
                      {activeExp.location}
                    </span>
                  </div>
                </div>

                {/* Compact Card Body */}
                <div className="p-5 sm:p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {activeExp.description}
                  </p>

                  {/* Punchy Highlights */}
                  {activeExp.achievements.length > 0 && (
                    <ul className="space-y-2">
                      {activeExp.achievements.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-foreground/85 leading-relaxed"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#FCE7F0] dark:bg-pink-500/20 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Footer: Tech Tags + Links on one tidy bar */}
                  <div className="pt-3.5 border-t border-[#F5D6E2]/70 dark:border-border flex flex-wrap items-center justify-between gap-3">
                    {activeExp.tags && (
                      <div className="flex flex-wrap gap-1.5">
                        {activeExp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-[#FFF3F7] dark:bg-pink-500/10 text-[#B54D72] dark:text-pink-200 text-[11px] font-medium border border-[#F5D6E2]/80 dark:border-pink-500/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {activeExp.links && activeExp.links.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {activeExp.links.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E68AA8] hover:bg-[#DC7A9A] text-white transition-all text-[11px] font-semibold shadow-sm hover:-translate-y-0.5"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Compact Certifications Row */}
        <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
          {certificates.map((cert, idx) => (
            <motion.a
              key={idx}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-card border border-[#F3D2DF] dark:border-border hover:border-[#E68AA8] hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FCE7F0] dark:bg-pink-500/15 text-[#C76485] dark:text-pink-300 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                    {cert.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
