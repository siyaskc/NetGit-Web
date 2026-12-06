"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";

const METRICS = [
  { value: "25+", label: "Automated Checks" },
  { value: "100%", label: "Offline & Read-Only" },
  { value: "< 5s", label: "Full Root-Cause Scan" },
];

export function InstallAndMetrics() {
  const { release, triggerDownload } = useLatestRelease();
  const [copiedShaCmd, setCopiedShaCmd] = useState(false);

  const certutilCmd = `certutil -hashfile ${release.installerName} SHA256`;
  const linuxShaCmd = `sha256sum ${release.installerName}`;

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(certutilCmd);
    } catch {
      // Visual confirmation fallback
    }
    setCopiedShaCmd(true);
    window.setTimeout(() => setCopiedShaCmd(false), 1800);
  };

  return (
    <section
      id="install"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
            Quick Install &amp; Checksum Verification
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
            From download to diagnosis in 3 steps.
          </h2>
          <p className="mt-3.5 text-base text-[#475569] dark:text-slate-300">
            Because NetGit is an independent open-source utility without a paid
            EV code-signing certificate, Windows displays SmartScreen on first
            launch. Verify binary integrity anytime using{" "}
            <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
              SHA256SUMS.txt
            </code>
            .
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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                01
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B1120] dark:text-white">
                Download {release.installerName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Grab{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/15">
                  {release.installerName}
                </code>{" "}
                ({release.installerSize}) or portable{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/15">
                  {release.portableName}
                </code>{" "}
                directly from GitHub Releases.
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerDownload("installer")}
              className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-4 py-2.5 text-xs font-semibold text-blue-600 ring-1 ring-slate-200/70 transition-colors hover:border-blue-300 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:ring-white/10 dark:hover:bg-white/15"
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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                02
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B1120] dark:text-white">
                Click &ldquo;More info &rarr; Run anyway&rdquo;
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                On the Microsoft Defender SmartScreen prompt, click{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  More info
                </strong>{" "}
                to reveal and click{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  Run anyway
                </strong>
                .
              </p>
            </div>
            <div className="mt-5 rounded-2xl bg-[#005A9E] p-3 text-xs text-white shadow-sm">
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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                03
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B1120] dark:text-white">
                Accept License &amp; Run 360° Scan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Accept the read-only license, approve UAC PowerShell telemetry
                access, and click{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  Run 360° Scan
                </strong>
                .
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 text-xs ring-1 ring-slate-200/60 dark:border-white/15 dark:bg-white/10 dark:ring-white/10">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1120] dark:text-white">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Ready on Windows 10/11
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                <Sparkles className="h-3 w-3 text-sky-200" />
                Scan
              </span>
            </div>
          </motion.div>
        </div>

        {/* SHA-256 Integrity Verification Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="liquid-glass mt-8 rounded-3xl p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-sky-400" />
              <h3 className="text-base font-bold text-[#0B1120] dark:text-white">
                Verify SHA-256 Binary Integrity
              </h3>
            </div>
            <a
              href={release.checksumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-blue-200/70 bg-blue-50/90 px-3 py-1 font-mono text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-300 dark:hover:bg-sky-500/25"
            >
              Open Official SHA256SUMS.txt &rarr;
            </a>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-[#0B1120] p-3.5 text-white ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
                  Windows (CMD / PowerShell)
                </span>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 hover:bg-white/20"
                >
                  {copiedShaCmd ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto font-mono text-xs text-sky-300">
                {certutilCmd}
              </pre>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#0B1120] p-3.5 text-white ring-1 ring-white/10">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-sky-400" />
                Linux / WSL / Git Bash
              </div>
              <pre className="mt-2 overflow-x-auto font-mono text-xs text-sky-300">
                {linuxShaCmd}
              </pre>
            </div>
          </div>
        </motion.div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="liquid-glass liquid-glass-hover mt-10 grid divide-y divide-slate-200/60 overflow-hidden rounded-3xl dark:divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center px-6 py-8 text-center"
            >
              <div className="bg-gradient-to-r from-[#0B1120] via-blue-600 to-sky-500 bg-clip-text font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-transparent dark:from-white dark:via-sky-300 dark:to-blue-400 sm:text-5xl">
                {item.value}
              </div>
              <div className="mt-2 text-sm font-medium text-[#475569] dark:text-slate-300">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
