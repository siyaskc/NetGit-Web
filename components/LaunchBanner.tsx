"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { GITHUB_RELEASES_URL } from "@/lib/release";
import { PillButton } from "@/components/ui/PillButton";

export function LaunchBanner() {
  const { release, triggerDownload } = useLatestRelease();

  return (
    <section className="relative px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2.25rem] border border-[#A855F7]/30 bg-gradient-to-br from-[#18191E] via-[#2A1948] to-[#5B21B6] px-6 py-14 text-center text-white shadow-[0_28px_72px_rgba(147,51,234,0.24)] sm:px-12 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-radial from-[#A855F7]/40 via-[#8B5CF6]/15 to-transparent blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="pill-accent inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide">
              {release.version} · asInvoker Safe · Windows, Linux &amp; WinGet
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
              Diagnose faster with NetGit.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E9D5FF]/90 sm:text-lg">
              11-module 360° network diagnostics,{" "}
              <code className="font-mono text-sm">netdiscover</code> peer
              topology, bilingual EN / മലയാളം AI guidance, Nmap &amp; Wireshark
              tools, and Privacy Guard XML / HTML / PDF reports.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <PillButton
                size="lg"
                variant="white"
                icon="download"
                onClick={() => triggerDownload("installer")}
                ariaLabel={`Download ${release.installerName}`}
              >
                Download NetGit ({release.version})
              </PillButton>

              <PillButton
                size="lg"
                variant="banner-glass"
                icon="arrow-up-right"
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Release {release.version} Notes
              </PillButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
