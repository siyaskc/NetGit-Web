"use client";

import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#141519]"
    >
      <div
        className="ambient-orb-1 absolute -top-44 right-[-10%] h-[620px] w-[760px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(147, 51, 234, 0.16) 0%, rgba(139, 92, 246, 0.08) 48%, transparent 76%)",
        }}
      />

      <div
        className="ambient-orb-2 absolute top-[32%] -left-44 h-[580px] w-[720px] rounded-full blur-[125px]"
        style={{
          background:
            "radial-gradient(circle at 48% 50%, rgba(168, 85, 247, 0.12) 0%, rgba(124, 58, 237, 0.06) 52%, transparent 78%)",
        }}
      />

      <div
        className="ambient-orb-1 absolute -bottom-48 left-[28%] h-[540px] w-[780px] rounded-full blur-[125px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.12) 0%, rgba(147, 51, 234, 0.06) 48%, transparent 76%)",
        }}
      />
    </div>
  );
}
