"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface PeachPillButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "glass" | "white";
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
      ? "bg-[#2563EB] text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] hover:bg-[#1D4ED8] hover:shadow-[0_16px_36px_rgba(37,99,235,0.38)]"
      : variant === "white"
      ? "bg-white text-[#0B1120] shadow-[0_12px_30px_rgba(11,17,32,0.16)] hover:bg-sky-50"
      : "border border-slate-200/90 bg-white/80 text-[#0B1120] backdrop-blur-xl shadow-[0_10px_28px_rgba(37,99,235,0.08)] hover:border-blue-300 hover:bg-white";

  const circleStyles =
    variant === "primary"
      ? "bg-white text-[#2563EB]"
      : variant === "white"
      ? "bg-[#2563EB] text-white"
      : "bg-[#0B1120] text-white group-hover:bg-[#2563EB]";

  const ArrowIcon = icon === "download" ? ArrowDown : ArrowUpRight;

  const content = (
    <>
      <span className="font-semibold tracking-tight">{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${circleSize} ${circleStyles}`}
      >
        <ArrowIcon
          className={`h-4 w-4 transition-transform duration-300 ${
            icon === "download"
              ? "group-hover:translate-y-0.5"
              : "group-hover:rotate-45"
          }`}
        />
      </span>
    </>
  );

  const sharedClassName = `group inline-flex cursor-pointer items-center justify-between whitespace-nowrap rounded-full transition-all duration-200 select-none ${sizeStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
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
      whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className={sharedClassName}
    >
      {content}
    </motion.button>
  );
}
