import React from "react";
import HeroContent from "./components/HeroContent";
import HeroAvatarCard from "./components/HeroAvatarCard";
import ScrollIndicator from "./components/ScrollIndicator";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) element.scrollIntoView({ behavior: "smooth" });
};

const coreTechs = [
  "React.js",
  "TypeScript",
  "Next.js",
  "Redux Toolkit",
  "Zustand",
  "React Query",
  "Tailwind CSS",
  "Flutter",
];

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background"
    >
      {/* Ambient background: soft glows + masked dot grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-primary/20 dark:bg-primary/15 blur-[120px]" />
        <div className="absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-secondary/20 dark:bg-secondary/10 blur-[120px]" />
        <div className="absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.14)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* pt clears the fixed header so the lanyard strap never runs behind the nav */}
      <div className="section-container relative z-10 w-full pt-32 pb-20 lg:pt-32 lg:pb-20">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-8 items-center">
          {/* Left Side: Typography and Call to Action */}
          <HeroContent
            scrollToSection={scrollToSection}
            coreTechs={coreTechs}
          />

          {/* Right Side: Clean Coordinated Portrait Card */}
          <HeroAvatarCard />
        </div>

        <ScrollIndicator scrollToSection={scrollToSection} targetId="about" />
      </div>
    </section>
  );
};

export default Hero;
