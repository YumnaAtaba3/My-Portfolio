import React from "react";
import { motion } from "framer-motion";

interface ScrollIndicatorProps {
  scrollToSection: (sectionId: string) => void;
  targetId: string;
}

/** Minimal mouse-style scroll cue — sits in the free space below the content. */
const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  scrollToSection,
  targetId,
}) => (
  <motion.button
    type="button"
    onClick={() => scrollToSection(targetId)}
    aria-label="Scroll to next section"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.2 }}
    className="group absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
  >
    <span className="relative w-6 h-10 rounded-full border-2 border-current flex justify-center">
      <motion.span
        className="absolute top-2 w-1 h-2 rounded-full bg-current"
        animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      />
    </span>
    <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
      Scroll
    </span>
  </motion.button>
);

export default ScrollIndicator;
