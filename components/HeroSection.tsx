"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileCode2,
  Languages,
  Layers,
  Network,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { PillButton } from "@/components/ui/PillButton";
import {
  DEVELOPER_PORTFOLIO_URL,
  GITHUB_RELEASES_URL,
  WINGET_PACKAGE_ID,
} from "@/lib/release";

const HERO_DIAGNOSTIC_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    label: "asInvoker Standard Launch",
    detail: "No forced UAC · On-demand elevation",
  },
  {
    icon: Layers,
    label: "11 Modules · 23 Core Checks",
    detail: "4 categories ready + IT ticket prep",
  },
  {
    icon: Network,
    label: "netdiscover Topology Map",
    detail: "Peer hostnames & This Device marker",
  },
  {
    icon: Languages,
    label: "Bilingual AI (EN / മലയാളം)",
    detail: "Live context & redacted IT tickets",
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
        {/* Release Capability Badge */}
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="surface-well inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#C084FC] sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
          <span>
            NetGit {release.version} · Standard-User Launch (asInvoker) ·
            Windows &amp; Linux
          </span>
        </motion.div>

        {/* Headline */}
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
          Resolve host/adapter/DNS context on startup, inspect subnet peers with{" "}
          <code className="font-mono text-sm text-[#C084FC]">netdiscover</code>,
          query a bilingual{" "}
          <strong className="text-white">EN / മലയാളം</strong> AI Assistant, and
          export redacted XML, HTML, or PDF reports—with optional UAC elevation
          for deep endpoint security, Nmap, and Wireshark/TShark tools.
        </motion.p>

        {/* Primary Action Buttons */}
        <motion.div
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <PillButton
            size="lg"
            variant="primary"
            icon="download"
            onClick={() => triggerDownload("installer")}
            ariaLabel={`Download ${release.installerName}`}
          >
            Download NetGit ({release.version})
          </PillButton>

          <PillButton
            size="lg"
            variant="glass"
            icon="arrow-up-right"
            href="#demo"
          >
            Explore Interactive Simulation
          </PillButton>
        </motion.div>

        {/* Distribution & Verification Summary Strip */}
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="surface-well mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3.5 gap-y-2 rounded-3xl px-5 py-2.5 text-xs text-[#8E92A4] sm:rounded-full"
        >
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#C084FC]"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
            <span>
              {release.version} · {release.installerSize}
            </span>
          </a>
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
            href="#install"
            className="inline-flex items-center gap-1 font-medium text-[#F3F4F6] hover:text-[#C084FC]"
          >
            <PackageCheck className="h-3.5 w-3.5 text-[#34D399]" />
            <span>WinGet ({WINGET_PACKAGE_ID})</span>
          </a>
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
        </motion.div>

        {/* Core Feature Highlights */}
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
                className="surface-card surface-interactive rounded-2xl p-4"
              >
                <span className="surface-well inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#C084FC]">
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

        {/* Maintainer Attribution */}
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
