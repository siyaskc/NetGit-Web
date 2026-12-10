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
import {
  GITHUB_RELEASES_URL,
  LATEST_COMMIT_SHORT,
  LATEST_SHA256_SUMS,
} from "@/lib/release";

const METRICS = [
  { value: "v5.2.2", label: "Matte Charcoal & Violet Workstation" },
  { value: "65+", label: "Endpoint Security & Net Checks" },
  { value: "100%", label: "Offline & Read-Only By Default" },
];

export function InstallAndMetrics() {
  const { release, triggerDownload } = useLatestRelease();
  const [copiedKey, setCopiedKey] = useState<"win" | "linux" | "cli" | null>(
    null
  );

  const winCmd = `Get-FileHash .\\${release.installerName} -Algorithm SHA256\ncertutil -hashfile ${release.installerName} SHA256`;
  const linuxCmd = `sha256sum --ignore-missing -c SHA256SUMS.txt\nchmod +x ${release.linuxName} && ./${release.linuxName}`;
  const cliCmd = `python cli.py verify ${release.installerName}\n# Exports anonymize PII/secrets by default (--no-anonymize to opt out)`;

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
          <span className="skeuo-well inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
            Downloads, Linux Execution &amp; SHA-256 Verification
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            {release.version} Builds for Windows &amp; Kali / Ubuntu.
          </h2>
          <p className="mt-3.5 text-base text-[#8E92A4]">
            Verify any binary with{" "}
            <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
              SHA256SUMS.txt
            </code>
            ,{" "}
            <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
              Verify a download…
            </code>{" "}
            inside NetGit, or{" "}
            <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
              python cli.py verify
            </code>{" "}
            from{" "}
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C084FC] underline underline-offset-2 hover:text-white"
            >
              GitHub Releases
            </a>
            .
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
            className="skeuo-card skeuo-interactive group flex cursor-pointer flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="btn-violet inline-flex h-9 w-9 items-center justify-center rounded-xl text-white">
                  <Download className="h-4 w-4" />
                </span>
                <span className="pill-violet rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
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
                Upgrades in place cleanly using AppMutex + CloseApplications.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
              Download .exe &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerDownload("portable")}
            className="skeuo-card skeuo-interactive group flex cursor-pointer flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="skeuo-well inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#C084FC]">
                  <FileCode2 className="h-4 w-4" />
                </span>
                <span className="pill-violet rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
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
                Zero-install standalone USB &amp; helpdesk workstation binary.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
              Download Portable &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => triggerDownload("linux")}
            className="skeuo-card skeuo-interactive group flex cursor-pointer flex-col justify-between rounded-[22px] p-5 text-left"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="skeuo-well inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#C084FC]">
                  <TerminalSquare className="h-4 w-4" />
                </span>
                <span className="pill-violet rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                  {release.linuxSize}
                </span>
              </div>
              <div className="mt-3.5 text-sm font-bold text-white">
                Kali / Ubuntu Binary
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#8E92A4]">
                {release.linuxName}
              </div>
              <p className="mt-2 text-xs text-[#8E92A4]">
                Native x86_64 binary with 66-check EndpointCheck_Linux.py.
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
            className="skeuo-card skeuo-interactive group flex flex-col justify-between rounded-[22px] p-5 text-left"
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
                Official release hashes for all three published binaries.
              </p>
            </div>
            <div className="mt-4 font-mono text-xs font-semibold text-[#C084FC] group-hover:underline">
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
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="skeuo-card skeuo-interactive flex flex-col justify-between rounded-[22px] p-6"
          >
            <div>
              <span className="btn-violet inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                01
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                Download &amp; Verify Digest
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                Check binary SHA-256 first using{" "}
                <strong className="text-white">Verify a download…</strong>{" "}
                inside NetGit,{" "}
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  python cli.py verify
                </code>
                , or OS hash commands below.
              </p>
            </div>
            <div className="skeuo-well mt-5 rounded-2xl px-3.5 py-2.5 font-mono text-xs text-[#F3F4F6]">
              In-place Windows upgrade via AppMutex
            </div>
          </motion.div>

          {/* Card 02 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="skeuo-card skeuo-interactive flex flex-col justify-between rounded-[22px] p-6"
          >
            <div>
              <span className="btn-violet inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                02
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                SmartScreen or chmod +x
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                Once SHA-256 matches, click{" "}
                <strong className="text-white">
                  More info &rarr; Run anyway
                </strong>{" "}
                on Windows, or run{" "}
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  chmod +x netgit-linux-x86_64
                </code>{" "}
                on Kali / Ubuntu.
              </p>
            </div>
            <div className="skeuo-well mt-5 rounded-2xl border border-[#A855F7]/30 p-3 text-xs text-white">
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

          {/* Card 03 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="skeuo-card skeuo-interactive flex flex-col justify-between rounded-[22px] p-6"
          >
            <div>
              <span className="btn-violet inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                03
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                Scan, Endpoint Suite &amp; Export
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8E92A4]">
                Seed local identity in &lt;10ms, open dedicated Endpoint
                Security findings, or export interactive PDF reports redacted
                by default (opt out via{" "}
                <code className="font-mono text-xs text-[#C084FC]">
                  --no-anonymize
                </code>
                ).
              </p>
            </div>
            <div className="skeuo-well mt-5 flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
                Windows 10/11 &amp; Linux
              </span>
              <span className="pill-violet rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold">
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
          className="skeuo-card mt-8 rounded-[22px] p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#A855F7]" />
              <h3 className="text-base font-bold text-white">
                SHA-256 Verification, Kali / Ubuntu Run &amp; CLI Commands
              </h3>
            </div>
            <a
              href={release.checksumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-skeuo rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#C084FC]"
            >
              Open Official SHA256SUMS.txt &rarr;
            </a>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <div className="skeuo-well overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Terminal className="h-3.5 w-3.5 text-[#A855F7]" />
                  Windows PowerShell / CMD
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("win", winCmd)}
                  className="btn-skeuo inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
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

            <div className="skeuo-well overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <TerminalSquare className="h-3.5 w-3.5 text-[#A855F7]" />
                  Kali / Ubuntu Linux
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("linux", linuxCmd)}
                  className="btn-skeuo inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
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

            <div className="skeuo-well overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#A855F7]" />
                  NetGit CLI Verify &amp; Export
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("cli", cliCmd)}
                  className="btn-skeuo inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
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

          {release.version === "v5.2.2" && (
            <div className="skeuo-well mt-4 rounded-2xl p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8E92A4]">
                <span>
                  Official v5.2.2 SHA-256 Digests (Commit{" "}
                  {LATEST_COMMIT_SHORT})
                </span>
                <span>Also available via GUI → Verify a download…</span>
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

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ y: -4, transition: { duration: 0.18 } }}
          className="skeuo-card skeuo-interactive mt-10 grid divide-y divide-white/10 overflow-hidden rounded-[22px] md:grid-cols-3 md:divide-x md:divide-y-0"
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
