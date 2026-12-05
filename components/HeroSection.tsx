"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, FileCode2, ShieldCheck, Sparkles } from "lucide-react";
import { GeminiAtmosphere } from "@/components/GeminiAtmosphere";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { PeachPillButton } from "@/components/ui/PeachPillButton";

export function HeroSection() {
  const { release, triggerDownload } = useLatestRelease();

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] px-4 pt-32 pb-20 sm:px-6 sm:pt-36 sm:pb-24"
    >
      {/* Gemini-inspired serene bluish-indigo atmospheric glow */}
      <GeminiAtmosphere />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/85 px-4 py-1.5 text-xs font-medium text-blue-600 shadow-xs backdrop-blur-md sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-500" />
          <span>
            Now with Offline AI Root-Cause Engine · Windows 10 &amp; 11
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
          className="mt-7 text-4xl font-bold tracking-[-0.03em] text-[#0B1120] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.06]"
        >
          Turn Network Chaos Into{" "}
          <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#6366F1] bg-clip-text text-transparent">
            Instant Clarity.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-xl sm:leading-relaxed"
        >
          Diagnose Layer 1–7 failures, port blocks, and TLS anomalies in one
          click — powered by 100% offline, read-only diagnostics.
        </motion.p>

        {/* Centered Pill CTAs */}
        <motion.div
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <PeachPillButton
            size="lg"
            variant="primary"
            icon="download"
            onClick={() => triggerDownload("installer")}
            ariaLabel={`Download ${release.installerName}`}
          >
            Download NetGit (.exe)
          </PeachPillButton>

          <PeachPillButton
            size="lg"
            variant="glass"
            icon="arrow-up-right"
            href="#features"
          >
            See It in Action
          </PeachPillButton>
        </motion.div>

        {/* Calm Release Metadata Pill */}
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="mt-9 inline-flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-slate-200/80 bg-white/80 px-5 py-2.5 text-xs text-[#475569] shadow-[0_8px_28px_rgba(37,99,235,0.06)] backdrop-blur-xl"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1120]">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            {release.version} · {release.installerSize}
          </span>
          <span className="text-slate-300">·</span>
          <button
            type="button"
            onClick={() => triggerDownload("portable")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-blue-600 hover:underline"
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>Portable ({release.portableSize})</span>
          </button>
          <span className="text-slate-300">·</span>
          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-blue-600"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
            <span>SHA-256 Verified</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
