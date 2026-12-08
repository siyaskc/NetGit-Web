"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  MousePointerClick,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";

export function DownloadModal() {
  const { release, activeDownload, isModalOpen, closeModal } =
    useLatestRelease();
  const [copiedHashCmd, setCopiedHashCmd] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isModalOpen, closeModal]);

  const isLinux = activeDownload === "linux";
  const isPortable = activeDownload === "portable";
  const fileName = isLinux
    ? release.linuxName
    : isPortable
    ? release.portableName
    : release.installerName;
  const fileSize = isLinux
    ? release.linuxSize
    : isPortable
    ? release.portableSize
    : release.installerSize;
  const fileUrl = isLinux
    ? release.linuxUrl
    : isPortable
    ? release.portableUrl
    : release.installerUrl;

  const verifyBlock = isLinux
    ? `sha256sum --ignore-missing -c SHA256SUMS.txt\nchmod +x ${fileName} && ./${fileName}\n# CLI verify: python cli.py verify ${fileName}`
    : `Get-FileHash .\\${fileName} -Algorithm SHA256\ncertutil -hashfile ${fileName} SHA256\npython cli.py verify ${fileName}`;

  const primaryCopyCmd = isLinux
    ? `sha256sum --ignore-missing -c SHA256SUMS.txt && chmod +x ${fileName}`
    : `Get-FileHash .\\${fileName} -Algorithm SHA256`;

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(primaryCopyCmd);
    } catch {
      // Visual confirmation fallback
    }
    setCopiedHashCmd(true);
    window.setTimeout(() => setCopiedHashCmd(false), 1800);
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-[#050814]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="liquid-glass relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/60 px-6 py-5 dark:border-white/10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-md shadow-blue-600/25">
                  <Download className="h-5 w-5 text-sky-100" />
                </span>
                <div>
                  <h2
                    id="download-modal-title"
                    className="text-base font-bold text-[#0B1120] dark:text-white sm:text-lg"
                  >
                    Download Started — Install &amp; SHA-256 Guide
                  </h2>
                  <p className="font-mono text-xs text-[#475569] dark:text-slate-300">
                    {fileName} · {release.version} ({fileSize})
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close install guide"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#475569] transition-colors hover:bg-white hover:text-[#0B1120] dark:border-white/15 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 px-6 py-5">
              {isLinux ? (
                <div className="rounded-2xl border border-blue-200/80 bg-blue-50/85 p-3.5 text-xs leading-relaxed text-slate-900 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-sky-100">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Terminal className="h-4 w-4 text-blue-600 dark:text-sky-300" />
                    Kali / Ubuntu / Debian x86_64 Setup
                  </span>
                  <p className="mt-1 text-slate-700 dark:text-sky-200/90">
                    Verify the SHA-256 digest first, mark the binary executable
                    with <code className="font-mono font-semibold">chmod +x</code>,
                    and run (use <code className="font-mono">sudo</code> only if
                    running privileged socket checks). Settings are stored in{" "}
                    <code className="font-mono">~/.config/NetGit</code>{" "}
                    (0700/0600).
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-amber-300/70 bg-amber-50/85 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-100">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                    Why does Windows SmartScreen appear?
                  </span>
                  <p className="mt-1 text-amber-900 dark:text-amber-200/90">
                    Independent unsigned Windows builds trigger SmartScreen.
                    Verify SHA-256 first (against{" "}
                    <code className="font-mono font-semibold">SHA256SUMS.txt</code>{" "}
                    or <strong>Verify a download…</strong> in NetGit), then run:
                  </p>
                </div>
              )}

              {isLinux ? (
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/65 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                      1
                    </span>
                    <p className="text-sm text-[#475569] dark:text-slate-300">
                      Verify checksum with{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/15">
                        sha256sum --ignore-missing -c SHA256SUMS.txt
                      </code>
                      .
                    </p>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/75 p-3.5 dark:border-blue-400/25 dark:bg-blue-500/15">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                      2
                    </span>
                    <p className="text-sm text-[#0B1120] dark:text-white">
                      Run{" "}
                      <code className="rounded bg-white px-2 py-0.5 font-mono text-xs font-semibold text-[#2563EB] ring-1 ring-blue-200 dark:bg-slate-900 dark:text-sky-300 dark:ring-blue-400/30">
                        chmod +x {fileName} &amp;&amp; ./{fileName}
                      </code>
                      .
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/65 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                      1
                    </span>
                    <p className="text-sm text-[#475569] dark:text-slate-300">
                      Open{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/15">
                        {fileName}
                      </code>{" "}
                      {activeDownload === "installer"
                        ? "(safely upgrades existing NetGit installs via AppMutex)"
                        : "from your downloads folder"}
                      .
                    </p>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/75 p-3.5 dark:border-blue-400/25 dark:bg-blue-500/15">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                      2
                    </span>
                    <p className="text-sm text-[#0B1120] dark:text-white">
                      Click{" "}
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#2563EB] ring-1 ring-blue-200 dark:bg-slate-900 dark:text-sky-300 dark:ring-blue-400/30">
                        <MousePointerClick className="h-3.5 w-3.5" />
                        More info
                      </span>{" "}
                      &rarr;{" "}
                      <span className="inline-flex rounded-full bg-[#2563EB] px-2.5 py-0.5 font-semibold text-white">
                        Run anyway
                      </span>
                      .
                    </p>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/65 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                      3
                    </span>
                    <div className="flex items-center gap-2 text-sm text-[#475569] dark:text-slate-300">
                      <span>
                        Click{" "}
                        <strong className="text-[#0B1120] dark:text-white">
                          Run Full 360° Scan
                        </strong>{" "}
                        and jump to the{" "}
                        <strong className="text-[#0B1120] dark:text-white">
                          AI Assistant
                        </strong>{" "}
                        tab for guided fixes.
                      </span>
                      <CheckCircle2 className="hidden h-4 w-4 shrink-0 text-emerald-500 sm:block" />
                    </div>
                  </div>
                </div>
              )}

              {/* SHA-256 Verification Commands */}
              <div className="rounded-2xl bg-[#0B1120] p-4 text-white ring-1 ring-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-sky-200">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    SHA-256 Verification Commands
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-sky-200 hover:bg-white/20"
                  >
                    {copiedHashCmd ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-300" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Verify Command</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2 overflow-x-auto font-mono text-xs text-sky-300">
                  {verifyBlock}
                </pre>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/60 px-6 py-4 text-xs dark:border-white/10">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={fileUrl}
                  download={fileName}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline dark:text-sky-300"
                >
                  <span>Didn&apos;t start? Retry download</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={release.checksumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-sky-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB] dark:text-sky-400" />
                  <span>SHA256SUMS.txt</span>
                </a>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer rounded-full bg-[#0B1120] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] dark:bg-white dark:text-[#0B1120] dark:hover:bg-sky-100"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
