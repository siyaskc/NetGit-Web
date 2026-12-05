"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  MousePointerClick,
  Sparkles,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";

const METRICS = [
  { value: "25+", label: "Automated Checks" },
  { value: "100%", label: "Offline & Read-Only" },
  { value: "< 5s", label: "Full Root-Cause Scan" },
];

export function InstallAndMetrics() {
  const { release, triggerDownload } = useLatestRelease();

  return (
    <section
      id="install"
      className="relative scroll-mt-24 bg-white/75 px-4 py-20 backdrop-blur-[2px] sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200/60 bg-blue-50/90 px-3 py-1 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
            Quick Install &amp; SmartScreen Guide
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] sm:text-4xl">
            From download to diagnosis in 3 steps.
          </h2>
          <p className="mt-3.5 text-base text-[#475569]">
            Because NetGit is an independent free utility without a paid EV
            code-signing certificate, Windows shows a standard SmartScreen
            confirmation on first launch.
          </p>
        </motion.div>

        {/* 3-Card Walkthrough */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Card 01 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-6 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)]"
          >
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                01
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B1120]">
                Download NetGit-Setup.exe
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Grab{" "}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200">
                  {release.installerName}
                </code>{" "}
                ({release.installerSize}) or portable{" "}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200">
                  {release.portableName}
                </code>{" "}
                directly from GitHub Releases.
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerDownload("installer")}
              className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-blue-600 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Trigger Download ({release.version})</span>
            </button>
          </motion.div>

          {/* Card 02 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between rounded-3xl border border-blue-200/80 bg-gradient-to-b from-blue-50/60 to-[#F8FAFC] p-6 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)]"
          >
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                02
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B1120]">
                Click &ldquo;More info &rarr; Run anyway&rdquo;
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                On the Microsoft Defender SmartScreen prompt, click{" "}
                <strong className="text-[#0B1120]">More info</strong> to reveal
                and click <strong className="text-[#0B1120]">Run anyway</strong>.
              </p>
            </div>
            <div className="mt-5 rounded-2xl bg-[#005A9E] p-3 text-xs text-white">
              <div className="font-semibold">Windows protected your PC</div>
              <div className="mt-2 flex items-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 font-semibold underline decoration-sky-300">
                  <MousePointerClick className="h-3 w-3" />
                  More info
                </span>
                <span>&rarr;</span>
                <span className="rounded bg-white px-2 py-0.5 font-bold text-[#005A9E]">
                  Run anyway
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 03 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-6 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)]"
          >
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                03
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B1120]">
                Accept License &amp; Run 360° Scan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Accept the read-only license, approve UAC PowerShell telemetry
                access, and click{" "}
                <strong className="text-[#0B1120]">Run 360° Scan</strong>.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1120]">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Ready on Windows 10/11
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                <Sparkles className="h-3 w-3 text-sky-200" />
                Scan
              </span>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="mt-12 grid divide-y divide-slate-200/80 overflow-hidden rounded-3xl border border-slate-200/85 bg-gradient-to-r from-[#F8FAFC] via-white to-[#F8FAFC] shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center px-6 py-8 text-center"
            >
              <div className="bg-gradient-to-r from-[#0B1120] via-blue-600 to-indigo-500 bg-clip-text font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
                {item.value}
              </div>
              <div className="mt-2 text-sm font-medium text-[#475569]">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
