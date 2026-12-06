"use client";

import React from "react";

export function GeminiAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F8FAFC] transition-colors duration-300 dark:bg-[#050814]"
    >
      {/* Flowing diagonal Gemini blue light ribbon */}
      <div
        className="gemini-wave absolute -top-24 left-[-12%] h-[520px] w-[124%] rounded-full opacity-90 blur-[115px] dark:opacity-80"
        style={{
          background:
            "linear-gradient(105deg, rgba(59, 130, 246, 0.18) 0%, rgba(56, 189, 248, 0.22) 48%, rgba(99, 102, 241, 0.18) 100%)",
        }}
      />

      {/* Top-center primary Royal Blue (#3B82F6) aura */}
      <div
        className="gemini-orb-1 absolute -top-40 left-1/2 h-[660px] w-[900px] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.25) 0%, rgba(37, 99, 235, 0.12) 48%, transparent 78%)",
        }}
      />

      {/* Right-center Sky Cyan (#38BDF8) drifting wave */}
      <div
        className="gemini-orb-2 absolute top-[14%] -right-40 h-[600px] w-[740px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 48% 50%, rgba(56, 189, 248, 0.23) 0%, rgba(59, 130, 246, 0.09) 54%, transparent 78%)",
        }}
      />

      {/* Left-lower Soft Indigo (#6366F1) soothing underglow */}
      <div
        className="gemini-orb-3 absolute top-[28%] -left-40 h-[620px] w-[760px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(99, 102, 241, 0.18) 0%, rgba(59, 130, 246, 0.08) 54%, transparent 78%)",
        }}
      />

      {/* Lower ambient blue wave for deeper sections */}
      <div
        className="gemini-orb-1 absolute -bottom-44 left-[25%] h-[560px] w-[820px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.19) 0%, rgba(37, 99, 235, 0.14) 46%, transparent 76%)",
        }}
      />
    </div>
  );
}
