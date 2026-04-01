"use client";

import { cn } from "@/lib/utils";

interface ContactButtonProps {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "whatsapp" | "call" | "instagram" | "external" | "maps";
  className?: string;
}

const variantStyles = {
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5a]",
  call: "bg-forest text-white hover:bg-forest/80",
  instagram:
    "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90",
  external: "bg-amber-primary text-white hover:bg-amber-dark",
  maps: "bg-blue-600 text-white hover:bg-blue-700",
};

export function ContactButton({
  label,
  icon,
  href,
  onClick,
  variant = "external",
  className,
}: ContactButtonProps) {
  const classes = cn(
    "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] font-semibold",
    "transition-all duration-200 cursor-pointer border-none outline-none",
    variantStyles[variant],
    className
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon && <span className="text-sm">{icon}</span>}
        {label}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {icon && <span className="text-sm">{icon}</span>}
      {label}
    </button>
  );
}
