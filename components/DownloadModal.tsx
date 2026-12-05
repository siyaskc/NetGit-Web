"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  MousePointerClick,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";

export function DownloadModal() {
  const { release, activeDownload, isModalOpen, closeModal } =
    useLatestRelease();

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

  const isPortable = activeDownload === "portable";
  const fileName = isPortable ? release.portableName : release.installerName;
  const fileSize = isPortable ? release.portableSize : release.installerSize;
  const fileUrl = isPortable ? release.portableUrl : release.installerUrl;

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
            className="fixed inset-0 bg-[#0B1120]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_32px_90px_rgba(11,17,32,0.28)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-blue-50/80 via-white to-sky-50/70 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-md shadow-blue-600/25">
                  <Download className="h-5 w-5 text-sky-100" />
                </span>
                <div>
                  <h2
                    id="download-modal-title"
                    className="text-base font-bold text-[#0B1120] sm:text-lg"
                  >
                    Download Started — 3-Step SmartScreen Install Guide
                  </h2>
                  <p className="font-mono text-xs text-[#475569]">
                    {fileName} · {release.version} ({fileSize})
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close install guide"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#475569] transition-colors hover:bg-slate-100 hover:text-[#0B1120]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 px-6 py-5">
              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <ShieldAlert className="h-4 w-4 text-amber-600" />
                  Why does Windows SmartScreen appear?
                </span>
                <p className="mt-1 text-amber-900">
                  Independent unsigned Windows utilities trigger Microsoft
                  Defender SmartScreen on first run. Follow these 3 quick
                  steps:
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                    1
                  </span>
                  <p className="text-sm text-[#475569]">
                    Open{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200">
                      {fileName}
                    </code>{" "}
                    from your browser downloads.
                  </p>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                    2
                  </span>
                  <p className="text-sm text-[#0B1120]">
                    Click{" "}
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#2563EB] ring-1 ring-blue-200">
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

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-mono text-xs font-bold text-white">
                    3
                  </span>
                  <div className="flex items-center gap-2 text-sm text-[#475569]">
                    <span>
                      Accept license, grant UAC PowerShell access, and click{" "}
                      <strong className="text-[#0B1120]">Run 360° Scan</strong>.
                    </span>
                    <CheckCircle2 className="hidden h-4 w-4 shrink-0 text-emerald-600 sm:block" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-[#F8FAFC] px-6 py-4 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={fileUrl}
                  download={fileName}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                >
                  <span>Didn&apos;t start? Retry download</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={release.checksumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#2563EB]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>SHA256SUMS.txt</span>
                </a>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer rounded-full bg-[#0B1120] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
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
