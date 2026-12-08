import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, RotateCw } from "lucide-react";

/** Desktop viewport the site is rendered at before being scaled down to fit. */
const DESKTOP_WIDTH = 1920;
const DESKTOP_HEIGHT = 1080;
/** Height of the fake browser chrome bar (h-9). */
const CHROME_HEIGHT = 36;

interface LivePreviewProps {
  url: string;
  title: string;
}

/**
 * Embeds a live website inside a browser frame, rendered at desktop width and
 * scaled to fit its container. Only works for sites that allow being framed
 * (no X-Frame-Options / frame-ancestors restriction).
 */
const LivePreview: React.FC<LivePreviewProps> = ({ url, title }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => setLoaded(false), [url, reloadKey]);

  // Fit a 1920×1080 (Full HD) viewport (so the site's 100vh = 1080px) inside the container.
  const scale =
    box.w && box.h
      ? Math.min(box.w / DESKTOP_WIDTH, Math.max(box.h - CHROME_HEIGHT, 0) / DESKTOP_HEIGHT)
      : 0;
  const frameW = DESKTOP_WIDTH * scale;
  const frameH = DESKTOP_HEIGHT * scale;
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div ref={containerRef} className="h-full w-full flex items-center justify-center">
    <div
      style={{ width: frameW || "100%" }}
      className="flex flex-col rounded-xl overflow-hidden bg-background ring-1 ring-black/5 dark:ring-white/10 shadow-[0_40px_80px_-30px_rgba(90,20,50,0.45)]">
      {/* Browser chrome */}
      <div className="shrink-0 flex items-center gap-3 px-3 h-9 bg-surface-variant border-b border-border/70">
        <span className="flex gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </span>
        <button
          type="button"
          onClick={() => setReloadKey((k) => k + 1)}
          aria-label="Reload preview"
          title="Reload"
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
        <span className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md bg-background/80 px-3 h-6 text-[11px] text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="truncate">{host}</span>
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-foreground/70 hover:text-primary transition-colors shrink-0"
        >
          Open site
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Scaled viewport */}
      <div className="relative shrink-0 overflow-hidden bg-white" style={{ height: frameH }}>
        {scale > 0 && (
          <iframe
            key={reloadKey}
            src={url}
            title={`${title} — live preview`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute top-0 left-0 border-0 origin-top-left"
            style={{
              width: DESKTOP_WIDTH,
              height: DESKTOP_HEIGHT,
              transform: `scale(${scale})`,
            }}
          />
        )}

        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="text-xs">Loading {host}…</span>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default LivePreview;
