import { motion } from "framer-motion";

interface ActionButtonProps {
  label: string;
  icon: React.ElementType;
  onClick?: () => void;
  variant?: "primary" | "soft" | "secondary";
  href?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  icon: Icon,
  onClick,
  variant = "primary",
  href,
}) => {
  const variantClasses = {
    primary:
      "bg-primary hover:bg-primary-dark text-white shadow-[0_10px_24px_-8px_hsl(var(--primary)/0.7)] hover:shadow-[0_14px_30px_-8px_hsl(var(--primary)/0.8)]",
    soft:
      "bg-[#FCE7F0] text-[#B54D72] border border-[#F5C9DB] shadow-[0_6px_16px_-8px_rgba(230,138,168,0.22)] hover:border-[#EAA5C0] hover:text-[#9C3B5E] dark:bg-pink-500/15 dark:text-pink-200 dark:border-pink-400/30",
    secondary:
      "bg-[#F9DCE8] text-[#A84468] border border-[#F2BED3] shadow-[0_6px_16px_-8px_rgba(230,138,168,0.22)] hover:border-[#E69AB8] hover:text-[#8F3556] dark:bg-pink-500/20 dark:text-pink-100 dark:border-pink-400/30",
  };

  return (
    <motion.a
      href={href}
      target={href && href.startsWith("http") ? "_blank" : undefined}
      rel={href && href.startsWith("http") ? "noopener noreferrer" : undefined}
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      className={`group relative overflow-hidden cursor-pointer px-5 py-2 rounded-full inline-flex items-center justify-center gap-2 font-semibold text-[13px] tracking-wide whitespace-nowrap transition-all duration-300 ${variantClasses[variant]}`}
    >
      {/* Smooth solid blush fill sweep on hover for soft/secondary buttons */}
      {variant !== "primary" && (
        <span className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-[#F5CFE0] dark:bg-pink-500/25 transition-transform duration-300 ease-out group-hover:translate-y-0" />
      )}

      <span className="relative z-10">{label}</span>
      <Icon className="relative z-10 w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </motion.a>
  );
};
