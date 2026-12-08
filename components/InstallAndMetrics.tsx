"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCheck2,
  FileCode2,
  MousePointerClick,
  ShieldCheck,
  Terminal,
  TerminalSquare,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { V410_COMMIT_SHORT, V410_SHA256_SUMS } from "@/lib/release";

const METRICS = [
  { value: "~0.5s", label: "Sub-Second Cold Startup (0.4s–0.8s)" },
  { value: "25+", label: "Automated Layer 1–7 Checks" },
  { value: "100%", label: "Offline & Read-Only By Default" },
];

export function InstallAndMetrics() {
  const { release, triggerDownload } = useLatestRelease();
  const [copiedKey, setCopiedKey] = useState<"win" | "linux" | "cli" | null>(
    null
  );

  const winCmd = `Get-FileHash .\\${release.installerName} -Algorithm SHA256\ncertutil -hashfile ${release.installerName} SHA256`;
  const linuxCmd = `sha256sum --ignore-missing -c SHA256SUMS.txt\nchmod +x ${release.linuxName} && ./${release.linuxName}`;
  const cliCmd = `python cli.py verify ${release.installerName}\n# Export reports anonymize PII/secrets by default (--no-anonymize to opt out)`;

  const handleCopy = async (key: "win" | "linux" | "cli", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Visual confirmation fallback
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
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
            Downloads, Linux Execution &amp; SHA-256 Verification
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
            {release.version} Builds for Windows &amp; Kali / Ubuntu.
          </h2>
          <p className="mt-3.5 text-base text-[#475569] dark:text-slate-300">
            Verify any binary with{" "}
            <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
              SHA256SUMS.txt
            </code>
            ,{" "}
            <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
              Verify a download…
            </code>{" "}
            inside NetGit, or{" "}
            <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
              python cli.py verify
            </code>{" "}
            before running.
          </p>
        </motion.div>

        {/* All 4 Release Downloads Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <button
            type="button"
            onClick={() => triggerDownload("installer")}
            className="liquid-glass liquid-glass-hover group flex cursor-pointer flex-col justify-between rounded-3xl p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Download className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-300">
                  {release.installerSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-[#0B1120] dark:text-white">
                Windows Installer
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#475569] dark:text-slate-400">
                {release.installerName}
              </div>
              <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">
                Upgrades in place cleanly using AppMutex + CloseApplications.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-blue-600 group-hover:underline dark:text-sky-300">
              Download .exe &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerDownload("portable")}
            className="liquid-glass liquid-glass-hover group flex cursor-pointer flex-col justify-between rounded-3xl p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:bg-sky-400/15 dark:text-sky-300">
                  <FileCode2 className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-300">
                  {release.portableSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-[#0B1120] dark:text-white">
                Windows Portable
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#475569] dark:text-slate-400">
                {release.portableName}
              </div>
              <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">
                Zero-install standalone USB &amp; helpdesk workstation binary.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-blue-600 group-hover:underline dark:text-sky-300">
              Download Portable &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerDownload("linux")}
            className="liquid-glass liquid-glass-hover group flex cursor-pointer flex-col justify-between rounded-3xl p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:bg-sky-400/15 dark:text-sky-300">
                  <TerminalSquare className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-300">
                  {release.linuxSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-[#0B1120] dark:text-white">
                Kali / Ubuntu Binary
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#475569] dark:text-slate-400">
                {release.linuxName}
              </div>
              <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">
                Native x86_64 binary with ip, /sys, /proc &amp; systemctl rules.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-blue-600 group-hover:underline dark:text-sky-300">
              Download Linux &rarr;
            </div>
          </button>

          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass liquid-glass-hover group flex flex-col justify-between rounded-3xl p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <FileCheck2 className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  SHA-256
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-[#0B1120] dark:text-white">
                Release Checksums
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#475569] dark:text-slate-400">
                SHA256SUMS.txt
              </div>
              <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">
                Official release hashes for all three signed-by-hash binaries.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-blue-600 group-hover:underline dark:text-sky-300">
              View SHA256SUMS.txt &rarr;
            </div>
          </a>
        </motion.div>

        {/* 3-Card Quick Install Walkthrough */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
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
                Download &amp; Verify Digest
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Check binary SHA-256 first using{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  Verify a download…
                </strong>{" "}
                inside NetGit,{" "}
                <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-xs text-[#0B1120] ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/15">
                  python cli.py verify
                </code>
                , or OS hash commands below.
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 font-mono text-xs text-[#0B1120] ring-1 ring-slate-200/60 dark:border-white/15 dark:bg-white/10 dark:text-white dark:ring-white/10">
              In-place Windows upgrade via AppMutex
            </div>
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
                SmartScreen or chmod +x
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Once SHA-256 matches, click{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  More info &rarr; Run anyway
                </strong>{" "}
                on Windows, or run{" "}
                <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-xs text-[#0B1120] ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/15">
                  chmod +x netgit-linux-x86_64
                </code>{" "}
                on Kali / Ubuntu.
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
                Scan, Ask AI &amp; Export Safely
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Launch in ~0.5s, trigger{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  Run Full 360° Scan
                </strong>
                , review root causes in{" "}
                <strong className="text-[#0B1120] dark:text-white">
                  AI Assistant
                </strong>
                , and export redacted reports by default (opt out via{" "}
                <code className="font-mono text-xs">--no-anonymize</code>).
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 text-xs ring-1 ring-slate-200/60 dark:border-white/15 dark:bg-white/10 dark:ring-white/10">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1120] dark:text-white">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Windows 10/11 &amp; Linux
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                360° Scan
              </span>
            </div>
          </motion.div>
        </div>

        {/* SHA-256 & Kali / CLI Verification Block */}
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
                SHA-256 Verification, Kali / Ubuntu Run &amp; CLI Commands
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

          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <div className="overflow-hidden rounded-2xl bg-[#0B1120] p-3.5 text-white ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
                  Windows PowerShell / CMD
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("win", winCmd)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 hover:bg-white/20"
                >
                  {copiedKey === "win" ? (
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
                {winCmd}
              </pre>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#0B1120] p-3.5 text-white ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <TerminalSquare className="h-3.5 w-3.5 text-sky-400" />
                  Kali / Ubuntu Linux
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("linux", linuxCmd)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 hover:bg-white/20"
                >
                  {copiedKey === "linux" ? (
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
                {linuxCmd}
              </pre>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#0B1120] p-3.5 text-white ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <FileCheck2 className="h-3.5 w-3.5 text-sky-400" />
                  NetGit CLI Verify &amp; Export
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("cli", cliCmd)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 hover:bg-white/20"
                >
                  {copiedKey === "cli" ? (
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
                {cliCmd}
              </pre>
            </div>
          </div>

          {release.version === "v4.1.0" && (
            <div className="mt-4 rounded-2xl border border-white/80 bg-white/75 p-4 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#475569] dark:text-slate-400">
                <span>
                  Official v4.1.0 SHA-256 Digests (Commit {V410_COMMIT_SHORT})
                </span>
                <span>Also available via GUI → Verify a download…</span>
              </div>
              <div className="space-y-1.5 font-mono text-xs">
                {V410_SHA256_SUMS.map((entry) => (
                  <div
                    key={entry.file}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="font-semibold text-[#0B1120] dark:text-white">
                      {entry.file}
                    </span>
                    <span className="break-all text-blue-700 dark:text-sky-300">
                      {entry.sha256}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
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
