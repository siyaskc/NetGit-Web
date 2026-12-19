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
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="surface-strong relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="btn-accent flex h-11 w-11 items-center justify-center rounded-2xl text-white">
                  <Download className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="download-modal-title"
                    className="text-base font-bold text-white sm:text-lg"
                  >
                    Download Started — Install &amp; SHA-256 Guide
                  </h2>
                  <p className="font-mono text-xs text-[#C084FC]">
                    {fileName} · {release.version} ({fileSize})
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close install guide"
                className="btn-surface inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#8E92A4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 px-6 py-5">
              {isLinux ? (
                <div className="surface-well rounded-2xl border border-[#A855F7]/30 p-3.5 text-xs leading-relaxed text-[#F3F4F6]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#C084FC]">
                    <Terminal className="h-4 w-4" />
                    Linux x86_64 Setup &amp; Localhost Parity
                  </span>
                  <p className="mt-1 text-[#8E92A4]">
                    Verify the SHA-256 digest first, mark executable with{" "}
                    <code className="font-mono font-semibold text-white">
                      chmod +x
                    </code>
                    , and launch. Supports native UI and headless{" "}
                    <code className="font-mono text-[#C084FC]">localhost</code>{" "}
                    browser GUI fallback; settings live in{" "}
                    <code className="font-mono text-[#C084FC]">
                      ~/.config/NetGit
                    </code>{" "}
                    (0700/0600).
                  </p>
                </div>
              ) : (
                <div className="pill-warn surface-well rounded-2xl p-3.5 text-xs leading-relaxed">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#FBBF24]">
                    <ShieldAlert className="h-4 w-4" />
                    Why does Windows SmartScreen appear?
                  </span>
                  <p className="mt-1 text-[#FDE68A]/90">
                    Independent unsigned Windows builds trigger SmartScreen.
                    Verify SHA-256 first (against{" "}
                    <code className="font-mono font-semibold text-white">
                      SHA256SUMS.txt
                    </code>{" "}
                    or <strong>Verify a download…</strong> inside NetGit), then
                    run safely as standard user (asInvoker):
                  </p>
                </div>
              )}

              {isLinux ? (
                <div className="space-y-2.5">
                  <div className="surface-well flex items-start gap-3 rounded-2xl p-3.5">
                    <span className="btn-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                      1
                    </span>
                    <p className="text-sm text-[#8E92A4]">
                      Verify checksum with{" "}
                      <code className="rounded bg-[#1E2026] px-1.5 py-0.5 font-mono text-xs font-semibold text-white">
                        sha256sum --ignore-missing -c SHA256SUMS.txt
                      </code>
                      .
                    </p>
                  </div>
                  <div className="surface-well flex items-start gap-3 rounded-2xl border border-[#A855F7]/30 p-3.5">
                    <span className="btn-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                      2
                    </span>
                    <p className="text-sm text-white">
                      Run{" "}
                      <code className="rounded bg-[#1E2026] px-2 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
                        chmod +x {fileName} &amp;&amp; ./{fileName}
                      </code>
                      .
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="surface-well flex items-start gap-3 rounded-2xl p-3.5">
                    <span className="btn-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                      1
                    </span>
                    <p className="text-sm text-[#8E92A4]">
                      Open{" "}
                      <code className="rounded bg-[#1E2026] px-1.5 py-0.5 font-mono text-xs font-semibold text-white">
                        {fileName}
                      </code>{" "}
                      {activeDownload === "installer"
                        ? "(safely upgrades existing NetGit installs in place)"
                        : "from your downloads folder"}
                      .
                    </p>
                  </div>

                  <div className="surface-well flex items-start gap-3 rounded-2xl border border-[#A855F7]/30 p-3.5">
                    <span className="btn-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                      2
                    </span>
                    <p className="text-sm text-white">
                      Click{" "}
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1E2026] px-2.5 py-0.5 font-semibold text-[#C084FC] ring-1 ring-[#A855F7]/40">
                        <MousePointerClick className="h-3.5 w-3.5" />
                        More info
                      </span>{" "}
                      &rarr;{" "}
                      <span className="btn-accent inline-flex rounded-full px-2.5 py-0.5 font-semibold text-white">
                        Run anyway
                      </span>
                      .
                    </p>
                  </div>

                  <div className="surface-well flex items-start gap-3 rounded-2xl p-3.5">
                    <span className="btn-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white">
                      3
                    </span>
                    <div className="flex items-center gap-2 text-sm text-[#8E92A4]">
                      <span>
                        Runs immediately as standard user; run{" "}
                        <strong className="text-white">Full 360° Scan</strong>{" "}
                        across 11 modules or elevate on demand for Nmap,
                        Wireshark &amp; Endpoint checks.
                      </span>
                      <CheckCircle2 className="hidden h-4 w-4 shrink-0 text-[#34D399] sm:block" />
                    </div>
                  </div>
                </div>
              )}

              <div className="surface-well rounded-2xl p-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8E92A4]">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#C084FC]">
                    <Terminal className="h-3.5 w-3.5" />
                    SHA-256 Verification Commands
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="btn-surface inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]"
                  >
                    {copiedHashCmd ? (
                      <>
                        <Check className="h-3 w-3 text-[#34D399]" />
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
                <pre className="mt-2 overflow-x-auto font-mono text-xs text-[#DDD6FE]">
                  {verifyBlock}
                </pre>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={fileUrl}
                  download={fileName}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#C084FC] hover:underline"
                >
                  <span>Didn&apos;t start? Retry download</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={release.checksumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#8E92A4] hover:text-[#C084FC]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A855F7]" />
                  <span>SHA256SUMS.txt</span>
                </a>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="btn-accent cursor-pointer rounded-full px-5 py-2 text-xs font-semibold text-white"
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
