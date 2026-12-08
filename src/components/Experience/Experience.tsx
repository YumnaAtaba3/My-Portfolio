import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { experiences as rawExperiences } from "@/data/experiences";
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

const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) =>
  name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
const isCurrent = (period: string) => /present/i.test(period);

const MONTHS = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
/** "April 2026 – Present" -> sortable number from the START date (year-only => January). */
const startValue = (period: string) => {
  const start = period.split(/[–-]/)[0].trim().toLowerCase();
  const year = Number(start.match(/\d{4}/)?.[0] ?? 0);
  const month = MONTHS.findIndex((m) => start.startsWith(m));
  return year * 12 + Math.max(0, month);
};

// Newest first, by start date
const experiences = [...rawExperiences].sort((a, b) => startValue(b.period) - startValue(a.period));

const Experience: React.FC = () => {
  const [active, setActive] = useState(0);
  const exp = experiences[active];
  const go = (i: number) => setActive((i + experiences.length) % experiences.length);

  return (
    <section id="experience" className="relative py-20 lg:py-28 bg-background overflow-hidden">
      <div className="pointer-events-none absolute -top-20 right-0 w-[520px] h-[320px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="section-container max-w-6xl relative z-10">
        {/* ---------- Header ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span className="w-8 h-px bg-primary" />
              Career Journey
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground leading-[1.1]">
              Experience &amp; <span className="gradient-text">Certifications</span>
            </h2>
          </div>
          <dl className="flex items-center divide-x divide-border">
            {[
              { v: "2+", l: "Years" },
              { v: pad(experiences.length), l: "Roles" },
              { v: pad(certificates.length), l: "Certificates" },
            ].map((s) => (
              <div key={s.l} className="px-5 first:pl-0 last:pr-0">
                <dd className="text-2xl font-bold text-foreground tabular-nums">{s.v}</dd>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</dt>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* ---------- Timeline + detail ---------- */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Timeline */}
          <ol className="lg:col-span-5 relative">
            <span className="absolute left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" aria-hidden />
            {experiences.map((e, i) => {
              const on = i === active;
              const current = isCurrent(e.period);
              return (
                <li key={e.company + i}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on}
                    className={`group relative w-full text-left flex gap-4 pl-0 pr-4 py-4 rounded-2xl transition-colors ${
                      on ? "bg-card shadow-[0_14px_36px_-22px_hsl(var(--primary)/0.55)] ring-1 ring-border" : "hover:bg-card/60"
                    }`}
                  >
                    {/* node */}
                    <span className="relative z-10 mt-1 w-8 flex justify-center shrink-0">
                      <span
                        className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                          on
                            ? "bg-primary border-primary ring-4 ring-primary/20"
                            : "bg-background border-border group-hover:border-primary/60"
                        }`}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                          {e.period}
                        </span>
                        {current && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <span className="relative flex w-1.5 h-1.5">
                              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-70" />
                              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            </span>
                            Current
                          </span>
                        )}
                      </span>
                      <span
                        className={`mt-1 block text-base font-bold transition-colors ${
                          on ? "text-foreground" : "text-foreground/80 group-hover:text-foreground"
                        }`}
                      >
                        {e.company}
                      </span>
                      <span className="block text-[13px] text-muted-foreground">{e.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Detail */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative rounded-3xl border border-border bg-card p-6 sm:p-8 overflow-hidden"
              >
                <span className="pointer-events-none absolute top-5 right-6 text-4xl leading-none font-black text-primary/10 select-none">
                  {pad(active + 1)}
                </span>

                {/* Head */}
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center text-sm font-bold tracking-wide shrink-0 shadow-[0_10px_24px_-10px_hsl(var(--primary)/0.8)]">
                    {initials(exp.company)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">
                      {exp.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-primary-dark dark:text-primary-light">
                      {exp.company}
                    </p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        {exp.location}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="relative mt-6 text-sm sm:text-[15px] text-foreground/75 leading-relaxed">
                  {exp.description}
                </p>

                {/* Highlights */}
                {exp.achievements.length > 0 && (
                  <ul className="relative mt-5 space-y-3">
                    {exp.achievements.map((a, i) => (
                      <li key={i} className="flex gap-3 text-[13px] sm:text-sm text-foreground/85 leading-relaxed">
                        <span className="mt-0.5 text-[11px] font-bold text-primary tabular-nums shrink-0 w-5">
                          {pad(i + 1)}
                        </span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tags + links */}
                <div className="relative mt-6 pt-5 border-t border-dashed border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {exp.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-md bg-surface-variant text-[11px] font-medium text-foreground/75">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {exp.links && exp.links.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 shrink-0">
                      {exp.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1 text-[13px] font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {l.label}
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Role navigation */}
                <div className="relative mt-6 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground tabular-nums">
                    Role <span className="font-semibold text-foreground">{pad(active + 1)}</span> / {pad(experiences.length)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => go(active - 1)}
                      aria-label="Previous role"
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground/70 hover:bg-primary hover:border-primary hover:text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(active + 1)}
                      aria-label="Next role"
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground/70 hover:bg-primary hover:border-primary hover:text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* ---------- Certifications ---------- */}
        <div className="mt-16">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Certifications
            <span className="flex-1 h-px bg-border" />
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {certificates.map((c, i) => (
              <motion.a
                key={c.url}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative flex items-center gap-4 p-5 rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_40px_-24px_hsl(var(--primary)/0.55)]"
              >
                <span className="pointer-events-none absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative w-12 h-12 rounded-xl border border-border bg-surface flex items-center justify-center text-lg font-black text-foreground shrink-0">
                  {c.issuer[0]}
                  <ShieldCheck className="absolute -bottom-1.5 -right-1.5 w-5 h-5 p-0.5 rounded-full bg-primary text-white" />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-foreground leading-snug">{c.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    {c.issuer}
                    <span className="w-1 h-1 rounded-full bg-border" />
                    {c.year}
                  </span>
                </span>
                <span className="relative hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-foreground/70 group-hover:text-primary transition-colors shrink-0">
                  View credential
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
