"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { GITHUB_REPO_URL } from "@/lib/release";
import { PeachPillButton } from "@/components/ui/PeachPillButton";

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
          className="relative overflow-hidden rounded-[2.25rem] border border-white/25 bg-gradient-to-br from-[#0B1120] via-[#172E6E] to-[#2563EB] px-6 py-14 text-center text-white shadow-[0_28px_72px_rgba(37,99,235,0.24)] backdrop-blur-2xl sm:px-12 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-radial from-sky-400/35 via-blue-400/15 to-transparent blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-200 backdrop-blur-md">
              {release.version} · Windows 10/11 &amp; Linux (x86_64) · 100%
              Read-Only
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
              Diagnose faster with NetGit.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-sky-100/90 sm:text-lg">
              Launch in under a second with built-in AI root-cause analysis and
              SHA-256 verified Windows &amp; Linux builds.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <PeachPillButton
                size="lg"
                variant="white"
                icon="download"
                onClick={() => triggerDownload("installer")}
                ariaLabel={`Download ${release.installerName}`}
              >
                Download NetGit (.exe)
              </PeachPillButton>

              <PeachPillButton
                size="lg"
                variant="banner-glass"
                icon="arrow-up-right"
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </PeachPillButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
