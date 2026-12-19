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
  PackageCheck,
  ShieldCheck,
  Terminal,
  TerminalSquare,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";
import {
  GITHUB_RELEASES_URL,
  LATEST_COMMIT_SHORT,
  LATEST_SHA256_SUMS,
  WINGET_PACKAGE_ID,
} from "@/lib/release";

const METRICS = [
  { value: "v5.2.7", label: "Windows & Linux Release" },
  { value: "11 / 23", label: "Modules & Core Checks on Launch" },
  { value: "100%", label: "Read-Only · Privacy Guard Default" },
];

export function InstallAndMetrics() {
  const { release, triggerDownload } = useLatestRelease();
  const [copiedKey, setCopiedKey] = useState<
    "winget" | "win" | "linux" | "cli" | null
  >(null);

  const wingetCmd = `winget install ${WINGET_PACKAGE_ID}`;
  const winCmd = `Get-FileHash .\\${release.installerName} -Algorithm SHA256\ncertutil -hashfile ${release.installerName} SHA256`;
  const linuxCmd = `sha256sum --ignore-missing -c SHA256SUMS.txt\nchmod +x ${release.linuxName} && ./${release.linuxName}`;
  const cliCmd = `python cli.py verify ${release.installerName}\n# Privacy Guard ON by default (--no-anonymize to opt out)`;

  const handleCopy = async (
    key: "winget" | "win" | "linux" | "cli",
    value: string
  ) => {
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
          <span className="surface-well inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
            Downloads, WinGet &amp; SHA-256 Verification
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            {release.version} Builds for Windows, Linux &amp; WinGet.
          </h2>
          <p className="mt-3.5 text-base text-[#8E92A4]">
            Download official binaries or verify digests against{" "}
            <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
              SHA256SUMS.txt
            </code>{" "}
            from the{" "}
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C084FC] underline underline-offset-2 hover:text-white"
            >
              v5.2.7 GitHub Release
            </a>{" "}
            or install directly via WinGet (
            <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
              {WINGET_PACKAGE_ID}
            </code>
            ).
          </p>
        </motion.div>

        {/* All 4 Official v5.2.7 Release Downloads */}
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
            className="surface-card surface-interactive group flex cursor-pointer flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="btn-accent inline-flex h-9 w-9 items-center justify-center rounded-xl text-white">
                  <Download className="h-4 w-4" />
                </span>
                <span className="pill-accent rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                  {release.installerSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-white">
                Windows Installer
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#8E92A4]">
                {release.installerName}
              </div>
              <p className="mt-2 text-xs text-[#8E92A4]">
                Launches cleanly as standard user (asInvoker) and upgrades in
                place.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
              Download Installer &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerDownload("portable")}
            className="surface-card surface-interactive group flex cursor-pointer flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="surface-well inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#C084FC]">
                  <FileCode2 className="h-4 w-4" />
                </span>
                <span className="pill-accent rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                  {release.portableSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-white">
                Windows Portable
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#8E92A4]">
                {release.portableName}
              </div>
              <p className="mt-2 text-xs text-[#8E92A4]">
                Zero-install single-file USB &amp; field engineering binary.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
              Download Portable &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerDownload("linux")}
            className="surface-card surface-interactive group flex cursor-pointer flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="surface-well inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#C084FC]">
                  <TerminalSquare className="h-4 w-4" />
                </span>
                <span className="pill-accent rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                  {release.linuxSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-white">
                Linux x86_64 Binary
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#8E92A4]">
                {release.linuxName}
              </div>
              <p className="mt-2 text-xs text-[#8E92A4]">
                Includes netdiscover topology, EndpointCheck_Linux &amp;
                localhost GUI parity.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
              Download Linux &rarr;
            </div>
          </button>

          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-interactive group flex flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="pill-pass inline-flex h-9 w-9 items-center justify-center rounded-xl">
                  <FileCheck2 className="h-4 w-4" />
                </span>
                <span className="pill-pass rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                  SHA-256
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-white">
                Release Checksums
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#8E92A4]">
                SHA256SUMS.txt
              </div>
              <p className="mt-2 text-xs text-[#8E92A4]">
                Official SHA-256 digests for all published {release.version}{" "}
                binaries.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
              View SHA256SUMS.txt &rarr;
            </div>
          </a>
        </motion.div>

        {/* WinGet Package Distribution Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="surface-card mt-6 flex flex-col items-start justify-between gap-4 rounded-[22px] p-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-center gap-3.5">
            <span className="pill-pass inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <PackageCheck className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-bold text-white">
                Also Available via Windows Package Manager (WinGet)
              </div>
              <p className="mt-0.5 text-xs text-[#8E92A4]">
                Install or upgrade NetGit directly from PowerShell or Windows
                Terminal using package ID{" "}
                <code className="font-mono font-semibold text-[#C084FC]">
                  {WINGET_PACKAGE_ID}
                </code>
                .
              </p>
            </div>
          </div>

          <div className="surface-well flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-2 sm:w-auto">
            <code className="font-mono text-xs font-semibold text-[#DDD6FE]">
              {wingetCmd}
            </code>
            <button
              type="button"
              onClick={() => handleCopy("winget", wingetCmd)}
              className="btn-surface inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[#C084FC]"
            >
              {copiedKey === "winget" ? (
                <>
                  <Check className="h-3 w-3 text-[#34D399]" />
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
        </motion.div>

        {/* 3-Card Quick Install Walkthrough */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Step 01 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="surface-card surface-interactive flex flex-col justify-between rounded-[22px] p-6"
          >
            <div>
              <span className="btn-accent inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                01
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                Download &amp; Verify Digest
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                Verify binary integrity against{" "}
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  SHA256SUMS.txt
                </code>{" "}
                using <strong className="text-white">Verify a download…</strong>{" "}
                in NetGit,{" "}
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  python cli.py verify
                </code>
                , or the OS hash commands below.
              </p>
            </div>
            <div className="surface-well mt-5 rounded-2xl px-3.5 py-2.5 font-mono text-xs text-[#F3F4F6]">
              Or install via winget: {WINGET_PACKAGE_ID}
            </div>
          </motion.div>

          {/* Step 02 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="surface-card surface-interactive flex flex-col justify-between rounded-[22px] p-6"
          >
            <div>
              <span className="btn-accent inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                02
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                Standard-User Launch or chmod +x
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                On Windows, click{" "}
                <strong className="text-white">
                  More info &rarr; Run anyway
                </strong>{" "}
                to start without an admin prompt. On Linux, run{" "}
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  chmod +x netgit-linux-x86_64
                </code>{" "}
                with automatic <code className="font-mono text-xs text-[#C084FC]">localhost</code> browser GUI fallback.
              </p>
            </div>
            <div className="surface-well mt-5 rounded-2xl border border-[#A855F7]/30 p-3 text-xs text-white">
              <div className="font-semibold text-[#C084FC]">
                Windows protected your PC
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded bg-[#1E2026] px-2 py-0.5 font-semibold underline decoration-[#C084FC]">
                  <MousePointerClick className="h-3 w-3" />
                  More info
                </span>
                <span>&rarr;</span>
                <span className="rounded bg-[#8B5CF6] px-2 py-0.5 font-bold text-white">
                  Run anyway
                </span>
              </div>
            </div>
          </motion.div>

          {/* Step 03 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="surface-card surface-interactive flex flex-col justify-between rounded-[22px] p-6"
          >
            <div>
              <span className="btn-accent inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                03
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                Scan, Map Peers &amp; Export Reports
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                Inspect auto-detected host context, run{" "}
                <code className="font-mono text-xs text-[#C084FC]">
                  netdiscover
                </code>{" "}
                topology or Nmap/TShark (UAC on demand), query AI in EN /
                മലയാളം, or view XML / HTML / PDF reports with Privacy Guard ON.
              </p>
            </div>
            <div className="surface-well mt-5 flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
                Windows 10/11 &amp; Linux
              </span>
              <span className="pill-accent rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold">
                360° Scan
              </span>
            </div>
          </motion.div>
        </div>

        {/* Verification & Digest Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="surface-card mt-8 rounded-[22px] p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#A855F7]" />
              <h3 className="text-base font-bold text-white">
                SHA-256 Verification &amp; Cross-Platform CLI Commands
              </h3>
            </div>
            <a
              href={release.checksumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-surface rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#C084FC]"
            >
              Open Official SHA256SUMS.txt &rarr;
            </a>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <div className="surface-well overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Terminal className="h-3.5 w-3.5 text-[#A855F7]" />
                  Windows PowerShell / CMD
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("win", winCmd)}
                  className="btn-surface inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
                >
                  {copiedKey === "win" ? (
                    <>
                      <Check className="h-3 w-3 text-[#34D399]" />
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
              <pre className="mt-2 overflow-x-auto font-mono text-xs text-[#DDD6FE]">
                {winCmd}
              </pre>
            </div>

            <div className="surface-well overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <TerminalSquare className="h-3.5 w-3.5 text-[#A855F7]" />
                  Linux x86_64
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("linux", linuxCmd)}
                  className="btn-surface inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
                >
                  {copiedKey === "linux" ? (
                    <>
                      <Check className="h-3 w-3 text-[#34D399]" />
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
              <pre className="mt-2 overflow-x-auto font-mono text-xs text-[#DDD6FE]">
                {linuxCmd}
              </pre>
            </div>

            <div className="surface-well overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#A855F7]" />
                  NetGit CLI Verify &amp; Privacy Guard
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("cli", cliCmd)}
                  className="btn-surface inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
                >
                  {copiedKey === "cli" ? (
                    <>
                      <Check className="h-3 w-3 text-[#34D399]" />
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
              <pre className="mt-2 overflow-x-auto font-mono text-xs text-[#DDD6FE]">
                {cliCmd}
              </pre>
            </div>
          </div>

          {release.version === "v5.2.7" && (
            <div className="surface-well mt-4 rounded-2xl p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8E92A4]">
                <span>
                  Official v5.2.7 SHA-256 Digests (Commit{" "}
                  {LATEST_COMMIT_SHORT})
                </span>
                <span>Verify offline via GUI → Verify a download…</span>
              </div>
              <div className="space-y-1.5 font-mono text-xs">
                {LATEST_SHA256_SUMS.map((entry) => (
                  <div
                    key={entry.file}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="font-semibold text-white">
                      {entry.file}
                    </span>
                    <span className="break-all text-[#C084FC]">
                      {entry.sha256}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ y: -4, transition: { duration: 0.18 } }}
          className="surface-card surface-interactive mt-10 grid divide-y divide-white/10 overflow-hidden rounded-[22px] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center px-6 py-8 text-center"
            >
              <div className="bg-gradient-to-r from-white via-[#C084FC] to-[#8B5CF6] bg-clip-text font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
                {item.value}
              </div>
              <div className="mt-2 text-sm font-medium text-[#8E92A4]">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
