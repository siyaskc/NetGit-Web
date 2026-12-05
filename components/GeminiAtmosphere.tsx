"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function GeminiAtmosphere() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top-center serene bluish-indigo Gemini radial aura (feathered gradient, zero heavy CSS blur filter) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.78, 1, 0.78] }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-44 left-1/2 h-[660px] w-[1040px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 42%, rgba(219, 234, 254, 0.95) 0%, rgba(224, 231, 255, 0.65) 38%, rgba(239, 246, 255, 0.35) 64%, transparent 78%)",
        }}
      />

      {/* Left calm indigo-sky radial drift */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.55, 0.85, 0.55] }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
        className="absolute top-[10%] -left-40 h-[560px] w-[720px]"
        style={{
          background:
            "radial-gradient(circle at 45% 50%, rgba(224, 231, 255, 0.8) 0%, rgba(239, 246, 255, 0.4) 45%, transparent 72%)",
        }}
      />

      {/* Right soft blue horizon radial aura */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.6, 0.9, 0.6] }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        className="absolute top-[8%] -right-40 h-[580px] w-[740px]"
        style={{
          background:
            "radial-gradient(circle at 55% 50%, rgba(219, 234, 254, 0.85) 0%, rgba(239, 246, 255, 0.4) 48%, transparent 74%)",
        }}
      />

      {/* Seamless light fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8FAFC] to-transparent" />
    </div>
  );
}
