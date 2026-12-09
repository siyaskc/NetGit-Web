"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface PeachPillButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "glass" | "white" | "banner-glass";
  icon?: "arrow-up-right" | "download";
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  ariaLabel?: string;
  size?: "sm" | "md" | "lg";
}

export function PeachPillButton({
  children,
  variant = "primary",
  icon = "arrow-up-right",
  onClick,
  href,
  target,
  rel,
  className = "",
  ariaLabel,
  size = "md",
}: PeachPillButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeStyles =
    size === "sm"
      ? "gap-2.5 pl-4 pr-1.5 py-1.5 text-sm"
      : size === "lg"
      ? "gap-3.5 pl-6 pr-2 py-2 text-base"
      : "gap-3 pl-5 pr-2 py-2 text-sm sm:text-base";

  const circleSize =
    size === "sm" ? "h-7 w-7" : size === "lg" ? "h-9 w-9" : "h-8 w-8";

  const variantStyles =
    variant === "primary"
      ? "btn-violet text-white"
      : variant === "white"
      ? "bg-white text-[#141519] shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:bg-[#F3E8FF]"
      : variant === "banner-glass"
      ? "border border-[#C084FC]/35 bg-[#121318]/80 text-[#F3F4F6] shadow-[inset_3px_3px_8px_rgba(0,0,0,0.75)] hover:border-[#C084FC]/65 hover:bg-[#1E2026]"
      : "btn-skeuo text-[#F3F4F6]";

  const circleStyles =
    variant === "primary"
      ? "bg-white text-[#7C3AED]"
      : variant === "white"
      ? "bg-[#8B5CF6] text-white"
      : variant === "banner-glass"
      ? "bg-[#9333EA] text-white"
      : "bg-[#121318] text-[#C084FC] ring-1 ring-white/10 group-hover:bg-[#8B5CF6] group-hover:text-white";

  const ArrowIcon = icon === "download" ? ArrowDown : ArrowUpRight;

  const content = (
    <>
      <span className="font-semibold tracking-tight">{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-200 ${circleSize} ${circleStyles}`}
      >
        <ArrowIcon
          className={`h-4 w-4 transition-transform duration-200 ${
            icon === "download"
              ? "group-hover:translate-y-0.5"
              : "group-hover:rotate-45"
          }`}
        />
      </span>
    </>
  );

  const sharedClassName = `group inline-flex cursor-pointer items-center justify-between whitespace-nowrap rounded-full select-none ${sizeStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        className={sharedClassName}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={prefersReducedMotion ? undefined : { y: -1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      className={sharedClassName}
    >
      {content}
    </motion.button>
  );
}
