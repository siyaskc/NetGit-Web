"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileCode2,
  Gauge,
  Radar,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { PeachPillButton } from "@/components/ui/PeachPillButton";
import { DEVELOPER_PORTFOLIO_URL } from "@/lib/release";

const HERO_DIAGNOSTIC_HIGHLIGHTS = [
  {
    icon: Sparkles,
    label: "AI Violet Bot & Root Cause",
    detail: "Offline tab + masked BYOK cloud",
  },
  {
    icon: Radar,
    label: "Full 360° Progress Ring",
    detail: "4 split domains · PASS/WARN/FAIL",
  },
  {
    icon: Gauge,
    label: "Matte Charcoal pywebview",
    detail: "Zero CDNs · Smooth hover-to-recess",
  },
  {
    icon: TerminalSquare,
    label: "Windows & Kali/Linux",
    detail: "100% read-only · SHA-256 verified",
  },
];

export function HeroSection() {
  const { release, triggerDownload } = useLatestRelease();

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-36 sm:pb-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="skeuo-well inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#C084FC] sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
          <span>
            NetGit {release.version} · Matte Charcoal &amp; Electric Violet ·
            Windows &amp; Linux
          </span>
        </motion.div>

        {/* Focused Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
          className="mt-7 text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.4rem] lg:leading-[1.06]"
        >
          Turn Network Chaos Into{" "}
          <span className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#8B5CF6] bg-clip-text text-transparent">
            Instant Clarity.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#8E92A4] sm:text-xl sm:leading-relaxed"
        >
          Diagnose Layer 1–7 failures, port exposure, and TLS anomalies in one
          click — built on a tactile matte charcoal pywebview shell with
          automated AI root-cause guidance and 100% read-only diagnostics.
        </motion.p>

        {/* Dual Pill CTAs */}
        <motion.div
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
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
            href="#demo"
          >
            Launch Interactive Demo
          </PeachPillButton>
        </motion.div>

        {/* Skeuomorphic Recessed Download & Integrity Capsule */}
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="skeuo-well mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3.5 gap-y-2 rounded-3xl px-5 py-2.5 text-xs text-[#8E92A4] sm:rounded-full"
        >
          <span className="inline-flex items-center gap-1.5 font-semibold text-white">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
            {release.version} · {release.installerSize}
          </span>
          <span className="text-[#626678]">·</span>
          <button
            type="button"
            onClick={() => triggerDownload("portable")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#C084FC] hover:underline"
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>Portable ({release.portableSize})</span>
          </button>
          <span className="text-[#626678]">·</span>
          <button
            type="button"
            onClick={() => triggerDownload("linux")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#C084FC] hover:underline"
          >
            <TerminalSquare className="h-3.5 w-3.5" />
            <span>Linux x86_64 ({release.linuxSize})</span>
          </button>
          <span className="text-[#626678]">·</span>
          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#F3F4F6] hover:text-[#C084FC]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#A855F7]" />
            <span>SHA-256 Verified</span>
          </a>
          <span className="text-[#626678]">·</span>
          <a
            href="#install"
            className="font-medium text-[#F3F4F6] hover:text-[#C084FC]"
          >
            SmartScreen &amp; Kali Guide
          </a>
        </motion.div>

        {/* Tactile Skeuomorphic Capability Tiles */}
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          className="mt-10 grid grid-cols-2 gap-3.5 text-left sm:grid-cols-4"
        >
          {HERO_DIAGNOSTIC_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="skeuo-card skeuo-interactive rounded-2xl p-4"
              >
                <span className="skeuo-well inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#C084FC]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="mt-2.5 text-xs font-bold text-white sm:text-sm">
                  {item.label}
                </div>
                <div className="mt-0.5 text-[11px] text-[#8E92A4]">
                  {item.detail}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Creator Attribution */}
        <motion.p
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-7 text-xs text-[#8E92A4]"
        >
          Engineered by{" "}
          <a
            href={DEVELOPER_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline decoration-[#A855F7]/70 underline-offset-4 transition-colors hover:text-[#C084FC]"
          >
            Siyas (siyaskc)
          </a>{" "}
          — Network Security Engineer &amp; SOC Analyst
        </motion.p>
      </div>
    </section>
  );
}
