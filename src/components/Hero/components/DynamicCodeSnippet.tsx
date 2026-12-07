import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const DynamicCodeSnippet: React.FC<{ techs: string[] }> = ({ techs }) => {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTech = techs[index];
    const fullText = `const experience = new Developer('${currentTech}');`;
    let timer: NodeJS.Timeout;

    const delay = isDeleting ? 40 : displayedText === fullText ? 1500 : 70;

    // eslint-disable-next-line prefer-const
    timer = setTimeout(() => {
      if (!isDeleting && displayedText !== fullText) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
      } else if (isDeleting && displayedText !== "") {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
      } else if (!isDeleting && displayedText === fullText) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % techs.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, index, techs]);

  return (
    <motion.div
      className="text-left font-mono bg-white/90 dark:bg-card/80 border border-pink-200/70 dark:border-border backdrop-blur-md px-5 py-4 rounded-2xl shadow-[0_10px_30px_-10px_rgba(236,72,153,0.14)] w-full max-w-lg mx-auto lg:mx-0 transition-all duration-300"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
    >
      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-pink-100/80 dark:border-border/60">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="text-[11px] text-muted-foreground/80">developer.ts</span>
      </div>
      <div className="flex items-center text-xs sm:text-sm min-h-[24px] whitespace-nowrap overflow-hidden">
        <span className="text-primary font-semibold mr-2 select-none">&gt;</span>
        <span className="text-foreground truncate">{displayedText}</span>
        <span className="inline-block w-1.5 h-4 bg-primary animate-pulse ml-1 shrink-0 rounded-sm" />
      </div>
      <p className="text-xs text-muted-foreground/80 mt-2">
        // Transforming ideas into responsive, scalable UIs.
      </p>
    </motion.div>
  );
};
