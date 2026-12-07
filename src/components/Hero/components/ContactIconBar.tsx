import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/yumna-ataba-b263802aa",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/YumnaAtaba3",
    label: "GitHub",
  },
  {
    icon: Mail,
    href: "mailto:yumnaataba33@gmail.com",
    label: "Email",
  },
];

const SocialButton: React.FC<(typeof socialLinks)[number]> = ({
  icon: Icon,
  href,
  label,
}) => {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="group relative w-11 h-11 rounded-xl border border-border bg-card text-foreground/70 flex items-center justify-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:border-primary hover:text-white hover:shadow-[0_10px_22px_-8px_hsl(var(--primary)/0.7)]"
    >
      <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} />
      {/* Tooltip */}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[11px] font-medium text-background opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
        {label}
      </span>
    </a>
  );
};

const ContactIconBar: React.FC = () => (
  <motion.div
    className="flex flex-wrap items-center gap-3 justify-center lg:justify-start"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.25 }}
  >
    {socialLinks.map((item) => (
      <SocialButton key={item.label} {...item} />
    ))}

    <span className="hidden sm:block w-px h-6 bg-border mx-2" aria-hidden />

    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      <MapPin className="w-4 h-4 text-primary" />
      Damascus, Syria
    </span>
  </motion.div>
);

export default ContactIconBar;
