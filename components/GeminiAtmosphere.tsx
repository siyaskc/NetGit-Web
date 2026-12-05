"use client";

import React from "react";

export function GeminiAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F8FAFC]"
    >
      {/* Top-center primary Royal Blue (#3B82F6 at 22%) aura wave */}
      <div
        className="gemini-orb-1 absolute -top-44 left-1/2 h-[640px] w-[860px] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.22) 0%, rgba(59, 130, 246, 0.08) 52%, transparent 78%)",
        }}
      />

      {/* Right-center Sky Cyan (#38BDF8 at 20%) drifting luminous wave */}
      <div
        className="gemini-orb-2 absolute top-[14%] -right-40 h-[580px] w-[720px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 48% 50%, rgba(56, 189, 248, 0.20) 0%, rgba(56, 189, 248, 0.07) 55%, transparent 78%)",
        }}
      />

      {/* Left-lower Soft Indigo (#6366F1 at 16%) soothing underglow */}
      <div
        className="gemini-orb-3 absolute top-[26%] -left-40 h-[620px] w-[740px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(99, 102, 241, 0.16) 0%, rgba(59, 130, 246, 0.06) 54%, transparent 78%)",
        }}
      />

      {/* Secondary bottom-center flowing Royal Blue + Cyan ribbon for lower sections */}
      <div
        className="gemini-orb-1 absolute -bottom-48 left-[30%] h-[540px] w-[780px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.16) 0%, rgba(59, 130, 246, 0.12) 45%, transparent 76%)",
        }}
      />
    </div>
  );
}
