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
    label: "AI Troubleshooting Assistant",
    detail: "Offline tab + masked BYOK cloud",
  },
  {
    icon: Radar,
    label: "Full 360° Progress Ring",
    detail: "Live layer, timer & PASS/WARN/FAIL",
  },
  {
    icon: Gauge,
    label: "Sub-Second Launch (~0.5s)",
    detail: "Repaint fix & AppMutex upgrades",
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
          className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-blue-600 dark:text-sky-300 sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-500 dark:text-sky-400" />
          <span>
            NetGit {release.version} · Built-In AI Troubleshooting Assistant ·
            Windows &amp; Linux
          </span>
        </motion.div>

        {/* Focused Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
          className="mt-7 text-4xl font-bold tracking-[-0.03em] text-[#0B1120] dark:text-white sm:text-6xl lg:text-[4.4rem] lg:leading-[1.06]"
        >
          Turn Network Chaos Into{" "}
          <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] bg-clip-text text-transparent">
            Instant Clarity.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-xl sm:leading-relaxed"
        >
          Diagnose Layer 1–7 failures, port blocks, and TLS anomalies in one
          click — featuring automated AI root-cause guidance, a frosted glass
          workstation UI, and 100% read-only diagnostics.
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
            href="#features"
          >
            See AI Assistant in Action
          </PeachPillButton>
        </motion.div>

        {/* Liquid Glass Download & Integrity Capsule */}
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="liquid-glass mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3.5 gap-y-2 rounded-3xl px-5 py-2.5 text-xs text-[#475569] dark:text-slate-300 sm:rounded-full"
        >
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1120] dark:text-white">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            {release.version} · {release.installerSize}
          </span>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <button
            type="button"
            onClick={() => triggerDownload("portable")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-blue-600 hover:underline dark:text-sky-300"
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>Portable ({release.portableSize})</span>
          </button>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <button
            type="button"
            onClick={() => triggerDownload("linux")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-blue-600 hover:underline dark:text-sky-300"
          >
            <TerminalSquare className="h-3.5 w-3.5" />
            <span>Linux x86_64 ({release.linuxSize})</span>
          </button>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
            <span>SHA-256 Verified</span>
          </a>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <a
            href="#install"
            className="font-medium text-[#475569] hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            SmartScreen &amp; Kali Guide
          </a>
        </motion.div>

        {/* Clean Frosted Diagnostic Capability Strip */}
        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4"
        >
          {HERO_DIAGNOSTIC_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="liquid-glass liquid-glass-hover rounded-2xl p-4"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-sky-400/15 dark:text-sky-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="mt-2.5 text-xs font-bold text-[#0B1120] dark:text-white sm:text-sm">
                  {item.label}
                </div>
                <div className="mt-0.5 text-[11px] text-[#475569] dark:text-slate-400">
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
          className="mt-7 text-xs text-[#475569] dark:text-slate-400"
        >
          Engineered by{" "}
          <a
            href={DEVELOPER_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0B1120] underline decoration-blue-400/60 underline-offset-4 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-sky-300"
          >
            Siyas (siyaskc)
          </a>{" "}
          — Network Security Engineer &amp; SOC Analyst
        </motion.p>
      </div>
    </section>
  );
}
