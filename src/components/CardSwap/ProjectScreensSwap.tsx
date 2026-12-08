import React, { useRef } from "react";
import CardSwap, { Card } from "./CardSwap";
import { useTheme } from "@/components/ThemeProvider";

const pad = (n: number) => String(n).padStart(2, "0");

interface ProjectScreensSwapProps {
  images: string[];
  name: string;
  /** Called when the FRONT card is clicked (cards behind are just brought forward). */
  onOpen?: (index: number) => void;
  /** @deprecated images are always shown uncropped now; kept for call-site compatibility */
  imageClassName?: string;
  /** Card size in px — the stack scales down automatically to fit its container. */
  width?: number;
  height?: number;
  delay?: number;
  className?: string;
}

/** A project's screenshots as a swipeable, auto-cycling 3D card stack. */
const ProjectScreensSwap: React.FC<ProjectScreensSwapProps> = ({
  images,
  name,
  onOpen,
  width = 560,
  // 30px header + 18px padding/gap, the rest is a 16:9 image area
  height = Math.round((width - 12) * (9 / 16)) + 48,
  delay = 2800,
  className = "",
}) => {
  const { theme } = useTheme();
  const front = useRef(0);

  return (
    <CardSwap
      theme={theme === "dark" ? "dark" : "light"}
      width={width}
      height={height}
      cardDistance={46}
      verticalDistance={52}
      depth={80}
      skewAmount={4}
      visibleCards={Math.min(4, images.length)}
      delay={delay}
      cardRadius={16}
      speed={1.5}
      dim={0.55}
      onChange={(i) => {
        front.current = i;
      }}
      onCardClick={(i) => {
        if (i === front.current) onOpen?.(i);
      }}
      className={className}
    >
      {images.map((src, i) => (
        <Card key={i}>
          <div className="card-swap-item">
            <div className="card-swap-head">
              <span className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              </span>
              <span className="card-swap-title flex-1">{name}</span>
              <span className="text-[11px] font-semibold opacity-60 tabular-nums">
                {pad(i + 1)} / {pad(images.length)}
              </span>
            </div>
            <div className="card-swap-media">
              {/* Blurred fill behind, full uncropped screenshot on top */}
              <img
                src={src}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                draggable={false}
                className="scale-125 blur-2xl opacity-40"
              />
              <img
                src={src}
                alt={`${name} screen ${i + 1}`}
                loading="lazy"
                decoding="async"
                draggable={false}
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>
        </Card>
      ))}
    </CardSwap>
  );
};

export default ProjectScreensSwap;
