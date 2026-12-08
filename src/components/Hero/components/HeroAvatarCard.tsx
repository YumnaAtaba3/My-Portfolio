import React from "react";
import profilePhoto from "../../../assets/hero-profile.webp";
import Lanyard from "./Lanyard";
import { Hand } from "lucide-react";

// Preload hero portrait immediately at module evaluation so it fetches in parallel with WebGL setup
if (typeof document !== "undefined") {
  const preload = document.createElement("link");
  preload.rel = "preload";
  preload.as = "image";
  preload.href = profilePhoto;
  preload.setAttribute("fetchpriority", "high");
  document.head.appendChild(preload);
}

const BACK_CARD_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1125" viewBox="0 0 800 1125">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff7fa"/>
      <stop offset="55%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#fceef3"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e37c9d"/>
      <stop offset="100%" stop-color="#f1a1ba"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1125" fill="url(#bg)"/>
  <circle cx="700" cy="180" r="190" fill="#f7c8d8" opacity="0.26"/>
  <circle cx="110" cy="960" r="220" fill="#fce1ea" opacity="0.38"/>
  <rect x="64" y="190" width="672" height="6" rx="3" fill="url(#accent)"/>
  <text x="400" y="330" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="26" font-weight="600" letter-spacing="6" fill="#c76485">DEVELOPER PASS</text>
  <text x="400" y="420" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="62" font-weight="800" fill="#3a212c">YUMNA ATABA</text>
  <text x="400" y="485" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="30" font-weight="500" fill="#9e4d69">Software Engineer | Frontend Developer</text>
  <rect x="175" y="545" width="450" height="62" rx="31" fill="url(#accent)"/>
  <text x="400" y="586" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="26" font-weight="600" fill="#ffffff">Reem Link Software</text>
  <text x="400" y="705" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="25" font-weight="500" fill="#754c5c">React.js • TypeScript • Next.js</text>
  <text x="400" y="755" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="25" font-weight="500" fill="#754c5c">Redux Toolkit • Zustand • React Query</text>
  <text x="400" y="805" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="25" font-weight="500" fill="#754c5c">Tailwind CSS • Flutter • AI / RAG</text>
  <line x1="140" y1="885" x2="660" y2="885" stroke="#f5c6d6" stroke-width="2"/>
  <text x="400" y="950" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="24" fill="#754c5c">Damascus, Syria</text>
  <text x="400" y="998" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="24" font-weight="600" fill="#c76485">yumnaataba33@gmail.com</text>
</svg>
`;

const BACK_CARD_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(BACK_CARD_SVG)}`;

const HeroAvatarCard: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-start order-1 lg:order-2 lg:self-start mt-4 lg:mt-6 w-full">
      {/* Halo behind the badge */}
      <div className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[310px] h-[310px] sm:w-[380px] sm:h-[380px]">
        <div className="absolute inset-6 rounded-full border border-primary/20" />
        <div className="absolute -inset-8 rounded-full border border-dashed border-primary/15 animate-rotate" />
      </div>

      <div className="w-full h-[440px] sm:h-[490px] lg:h-[530px] relative">
        <Lanyard
          frontImage={profilePhoto}
          backImage={BACK_CARD_URL}
          imageFit="cover"
          frontPositionY={0.38}
          frontZoom={1.18}
          cardColor="#ffffff"
          orientation="portrait"
          finish="glossy"
          cornerRadius={0.28}
          size={0.78}
          anchor="center"
          strapLength={0.04}
          strapColor="#E68AA8"
          strapWidth={0.65}
          metal="silver"
          gravity={1}
          damping={0.55}
          elasticity={0.5}
          breeze={0.35}
          interactive={true}
          intro={true}
        />
      </div>

      <p className="relative z-20 -mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/80 backdrop-blur border border-border text-[11px] text-muted-foreground select-none">
        <Hand className="w-3.5 h-3.5 text-primary" />
        Drag to swing · Click to flip
      </p>
    </div>
  );
};

export default HeroAvatarCard;
