"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileText,
  GitCompareArrows,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";

const FIX_COMMAND = `netsh interface ip set dns name="Ethernet" static 1.1.1.1 && ipconfig /flushdns`;

const INITIAL_BARS = [
  14, 16, 13, 15, 22, 44, 16, 14, 13, 18, 15, 34, 14, 13, 15, 16, 14, 12,
];
const NEXT_BARS = [14, 17, 13, 21, 41, 15, 13, 12, 18, 30, 14, 13];

const SCAN_LAYERS = [
  { label: "Layer 1–2 · Adapter Link & ARP", checks: 7, pass: 7, warn: 0, fail: 0 },
  { label: "Layer 3 · Gateway, Route & Path-MTU", checks: 14, pass: 13, warn: 1, fail: 0 },
  { label: "Layer 4–7 · DNS Split, Ports & TLS 1.3", checks: 21, pass: 19, warn: 1, fail: 1 },
  { label: "Full 360° Scan Complete", checks: 25, pass: 22, warn: 2, fail: 1 },
];

export function SplitShowcases() {
  const [aiMode, setAiMode] = useState<"offline" | "byok">("offline");
  const [copiedFix, setCopiedFix] = useState(false);

  const [scanActive, setScanActive] = useState(false);
  const [scanStageIdx, setScanStageIdx] = useState(3);
  const [elapsedSec, setElapsedSec] = useState(3.8);

  const [watchTarget, setWatchTarget] = useState<"192.168.1.1" | "1.1.1.1">(
    "192.168.1.1"
  );
  const [watchRunning, setWatchRunning] = useState(true);
  const [bars, setBars] = useState<number[]>(INITIAL_BARS);
  const idxRef = useRef(0);

  const [anonymizeReport, setAnonymizeReport] = useState(true);

  useEffect(() => {
    if (!scanActive) return;
    const timer = window.setInterval(() => {
      setScanStageIdx((prev) => {
        if (prev >= SCAN_LAYERS.length - 1) {
          setScanActive(false);
          return prev;
        }
        return prev + 1;
      });
      setElapsedSec((prev) => Number(Math.min(3.8, prev + 0.9).toFixed(1)));
    }, 850);
    return () => window.clearInterval(timer);
  }, [scanActive]);

  useEffect(() => {
    if (!watchRunning) return;
    const timer = window.setInterval(() => {
      const base = NEXT_BARS[idxRef.current % NEXT_BARS.length];
      idxRef.current += 1;
      const val = watchTarget === "1.1.1.1" ? base + 5 : base;
      setBars((prev) => [...prev.slice(1), val]);
    }, 900);
    return () => window.clearInterval(timer);
  }, [watchRunning, watchTarget]);

  const handleCopyFix = async () => {
    try {
      await navigator.clipboard.writeText(FIX_COMMAND);
    } catch {
      // Visual confirmation fallback
    }
    setCopiedFix(true);
    window.setTimeout(() => setCopiedFix(false), 1800);
  };

  const handleToggleScan = () => {
    if (scanActive) {
      setScanActive(false);
      return;
    }
    setScanStageIdx(0);
    setElapsedSec(0.8);
    setScanActive(true);
  };

  const currentStage = SCAN_LAYERS[scanStageIdx];
  const totalChecks = 25;
  const progressPct = Math.round((currentStage.checks / totalChecks) * 100);
  const ringCircumference = 2 * Math.PI * 52;
  const ringOffset =
    ringCircumference - (progressPct / 100) * ringCircumference;

  const avgMs = Math.round(bars.reduce((s, v) => s + v, 0) / bars.length);
  const peakMs = Math.max(...bars);
  const minMs = Math.min(...bars);
  const jitterMs = Math.max(1, Math.round((peakMs - minMs) * 0.28));

  return (
    <section
      id="features"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-24 sm:space-y-32">
        {/* ROW 1: AI Network Troubleshooting Assistant */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
              <Bot className="h-3.5 w-3.5" />
              AI Network Troubleshooting Assistant
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
              Your AI Troubleshooting Sidekick, Offline First
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
              Jump from{" "}
              <strong className="text-[#0B1120] dark:text-white">
                Full 360° Scan
              </strong>{" "}
              results straight into automated root-cause analysis and guided
              remediation inside the dedicated{" "}
              <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
                AI Assistant
              </code>{" "}
              workspace tab—or trigger{" "}
              <strong className="text-[#0B1120] dark:text-white">
                Ask AI Assistant
              </strong>{" "}
              directly from the dashboard summary rail.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120] dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Offline agent answers strictly from local telemetry (0 bytes sent)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Optional BYOK cloud AI connectors encrypted per-user
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Mandatory PII, secret, email &amp; IP redaction + live Preview
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="liquid-glass liquid-glass-hover overflow-hidden rounded-3xl p-5 sm:p-6">
              {/* Tab Bar inside Workstation Mockup */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0B1120] dark:text-white">
                  <Sparkles className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  <span>TAB: AI ASSISTANT</span>
                </div>
                <div className="inline-flex rounded-full border border-white/80 bg-white/75 p-0.5 ring-1 ring-slate-200/60 dark:border-white/15 dark:bg-white/10 dark:ring-white/10">
                  <button
                    type="button"
                    onClick={() => setAiMode("offline")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      aiMode === "offline"
                        ? "bg-blue-600 text-white"
                        : "text-[#475569] hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    Offline Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiMode("byok")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      aiMode === "byok"
                        ? "bg-blue-600 text-white"
                        : "text-[#475569] hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    BYOK Cloud Preview
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    {aiMode === "offline"
                      ? "OFFLINE ROOT-CAUSE SUMMARY · 0 BYTES SENT"
                      : "BYOK REDACTION PREVIEW · VERIFIED BEFORE SEND"}
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-medium">
                    3.8s Scan
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold sm:text-base">
                  {aiMode === "offline"
                    ? "Primary DNS Resolver 10.20.0.53 Unreachable — Raw TCP 1.1.1.1:443 Succeeded"
                    : "Host [HOST-1] DNS [INTERNAL_IP_1] timed out; raw TCP 1.1.1.1:443 OK. Token & user path masked."}
                </p>
              </div>

              {aiMode === "offline" ? (
                <div className="mt-4 space-y-2.5">
                  {[
                    {
                      layer: "L1/L2",
                      title: "NIC Link & ARP Gateway Resolution",
                      status: "PASS" as const,
                      ms: "0.9 ms",
                    },
                    {
                      layer: "L3",
                      title: "Path-MTU 1472B Fragmentation Check",
                      status: "WARN" as const,
                      ms: "4.6 ms",
                    },
                    {
                      layer: "L4–7",
                      title: "DNS Split Test (10.20.0.53 vs 1.1.1.1)",
                      status: "FAIL" as const,
                      ms: "2004 ms",
                    },
                  ].map((row) => (
                    <div
                      key={row.layer}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-3 ring-1 ring-slate-200/50 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:ring-white/5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="shrink-0 rounded-lg bg-slate-100/90 px-2 py-1 font-mono text-xs font-bold text-[#0B1120] dark:bg-white/10 dark:text-white">
                          {row.layer}
                        </span>
                        <span className="truncate text-xs font-semibold text-[#0B1120] dark:text-slate-100 sm:text-sm">
                          {row.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="hidden font-mono text-xs tabular-nums text-[#475569] dark:text-slate-400 sm:inline">
                          {row.ms}
                        </span>
                        {row.status === "PASS" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            PASS
                          </span>
                        )}
                        {row.status === "WARN" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-700 ring-1 ring-amber-500/30 dark:text-amber-300">
                            <AlertTriangle className="h-3 w-3" />
                            WARN
                          </span>
                        )}
                        {row.status === "FAIL" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-rose-700 ring-1 ring-rose-500/30 dark:text-rose-300">
                            <XCircle className="h-3 w-3" />
                            FAIL
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 space-y-2.5 rounded-2xl border border-white/80 bg-white/75 p-4 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0B1120] dark:text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                      Preview Outbound BYOK Prompt (Redacted Automatically)
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      PII &amp; SECRETS SCRUBBED
                    </span>
                  </div>
                  <div className="space-y-1.5 font-mono text-xs text-[#475569] dark:text-slate-300">
                    <div>
                      Host &amp; Path:{" "}
                      <span className="font-semibold text-[#0B1120] dark:text-white">
                        [HOST-1] · C:\Users\[REDACTED_USER]\NetGit
                      </span>
                    </div>
                    <div>
                      Internal IP:{" "}
                      <span className="font-semibold text-[#0B1120] dark:text-white">
                        [INTERNAL_IP_1] (DNS UDP/53 timeout)
                      </span>
                    </div>
                    <div>
                      API / Webhook / Email:{" "}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-300">
                        [REDACTED_SECRET] · [REDACTED_WEBHOOK] · [REDACTED_EMAIL]
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 overflow-hidden rounded-2xl bg-[#0B1120] p-4 text-white ring-1 ring-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    AI Remediation Guidance
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyFix}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    {copiedFix ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-sky-200" />
                        <span>Copy Fix Command</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2.5 max-w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-sky-300 sm:break-words">
                  {FIX_COMMAND}
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 2: Full 360° Scan Ring & Responsive Summary Rail */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="liquid-glass liquid-glass-hover rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0B1120] dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  FULL 360° SCAN WORKSPACE
                </span>
                <button
                  type="button"
                  onClick={handleToggleScan}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2563EB] px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  {scanActive ? (
                    <>
                      <XCircle className="h-3.5 w-3.5 text-rose-200" />
                      <span>Cancel</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3.5 w-3.5 text-sky-200" />
                      <span>Simulate Ring Scan</span>
                    </>
                  )}
                </button>
              </div>

              {/* Animated Progress Ring + Counters */}
              <div className="mt-5 grid items-center gap-5 rounded-2xl border border-white/80 bg-white/75 p-5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5 sm:grid-cols-12">
                <div className="relative mx-auto flex h-32 w-32 items-center justify-center sm:col-span-5">
                  <svg
                    className="h-32 w-32 -rotate-90"
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="currentColor"
                      strokeWidth="9"
                      fill="none"
                      className="text-blue-100 dark:text-slate-800"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="url(#scanRingGrad)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-500 ease-out"
                    />
                    <defs>
                      <linearGradient id="scanRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-lg font-bold tabular-nums text-[#0B1120] dark:text-white">
                      {currentStage.checks} / {totalChecks}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#475569] dark:text-slate-400">
                      {elapsedSec.toFixed(1)}s elapsed
                    </span>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-7">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                      Active Layer
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#0B1120] dark:text-white">
                      {currentStage.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-emerald-500/10 px-3 py-2 text-center ring-1 ring-emerald-500/20">
                      <div className="font-mono text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                        {currentStage.pass}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-emerald-700/80 dark:text-emerald-300/80">
                        PASS
                      </div>
                    </div>
                    <div className="rounded-xl bg-amber-500/10 px-3 py-2 text-center ring-1 ring-amber-500/20">
                      <div className="font-mono text-base font-bold tabular-nums text-amber-700 dark:text-amber-300">
                        {currentStage.warn}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-amber-700/80 dark:text-amber-300/80">
                        WARN
                      </div>
                    </div>
                    <div className="rounded-xl bg-rose-500/10 px-3 py-2 text-center ring-1 ring-rose-500/20">
                      <div className="font-mono text-base font-bold tabular-nums text-rose-700 dark:text-rose-300">
                        {currentStage.fail}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-rose-700/80 dark:text-rose-300/80">
                        FAIL
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Responsive Dashboard Summary Rail */}
              <div className="mt-4 rounded-2xl border border-white/80 bg-white/75 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                  <span>Responsive Dashboard Summary Rail</span>
                  <span>Collapses cleanly on narrow screens</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded-xl bg-slate-100/80 px-2.5 py-2 font-mono text-[11px] dark:bg-white/10">
                    <div className="text-[#475569] dark:text-slate-400">Latency</div>
                    <div className="font-bold text-[#0B1120] dark:text-white">14 ms</div>
                  </div>
                  <div className="rounded-xl bg-slate-100/80 px-2.5 py-2 font-mono text-[11px] dark:bg-white/10">
                    <div className="text-[#475569] dark:text-slate-400">DNS Health</div>
                    <div className="font-bold text-rose-600 dark:text-rose-300">1 Split</div>
                  </div>
                  <div className="rounded-xl bg-slate-100/80 px-2.5 py-2 font-mono text-[11px] dark:bg-white/10">
                    <div className="text-[#475569] dark:text-slate-400">Open Ports</div>
                    <div className="font-bold text-[#0B1120] dark:text-white">3 Audited</div>
                  </div>
                  <div className="rounded-xl bg-slate-100/80 px-2.5 py-2 font-mono text-[11px] dark:bg-white/10">
                    <div className="text-[#475569] dark:text-slate-400">TLS Check</div>
                    <div className="font-bold text-emerald-600 dark:text-emerald-300">TLS 1.3 OK</div>
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                    <Sparkles className="h-3 w-3 text-sky-200" />
                    Ask AI Assistant
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#0B1120] dark:border-white/15 dark:bg-white/10 dark:text-white">
                    <FileText className="h-3 w-3 text-blue-600 dark:text-sky-400" />
                    Export Report
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="order-1 min-w-0 lg:order-2 lg:col-span-5"
          >
            <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              v4.1.0 Progress Ring &amp; Summary Rail
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
              Live 360° Ring &amp; Responsive Rail
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
              Monitor every OSI probe through an animated circular ring showing
              the active layer, elapsed timer,{" "}
              <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
                N / total
              </code>{" "}
              progress, live{" "}
              <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
                PASS / WARN / FAIL
              </code>{" "}
              counters, and one-click <strong className="text-[#0B1120] dark:text-white">Cancel</strong>—then pivot from the summary rail straight into{" "}
              <strong className="text-[#0B1120] dark:text-white">Ask AI Assistant</strong>.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120] dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Latency, DNS, open ports, TLS &amp; Export in one rail</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Adapts smoothly from ultrawide monitors to narrow split panes
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Supports <code className="font-mono text-xs">NETGIT_NO_EFFECTS=1</code> for low-GPU sessions
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* ROW 3: Live Watch Mode */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
              <Activity className="h-3.5 w-3.5" />
              Live Watch Mode
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
              Catch Drops Before Users Complain
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
              Intermittent VoIP stutters and VPN disconnects never show up on a
              single ping. NetGit&apos;s Live Watch Mode streams sub-second
              latency, packet-loss percentage, and jitter spikes in real time so
              you spot Wi-Fi roaming drops and bufferbloat immediately.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120] dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Continuous gateway vs. public DNS target comparison</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Automatic visual spike alerts above latency thresholds</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Lightweight zero-overhead sampling loop</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="liquid-glass liquid-glass-hover rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-3 ring-1 ring-slate-200/50 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                <div className="flex flex-wrap items-center gap-2">
                  <Activity className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  <span className="font-mono text-xs font-bold text-[#0B1120] dark:text-white">
                    LIVE WATCH MODE
                  </span>
                  {(["192.168.1.1", "1.1.1.1"] as const).map((host) => (
                    <button
                      key={host}
                      type="button"
                      onClick={() => setWatchTarget(host)}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                        watchTarget === host
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-[#475569] hover:text-[#0B1120] dark:bg-white/10 dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      {host}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setWatchRunning((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-xs font-semibold text-[#0B1120] ring-1 ring-slate-200/60 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-white/15 dark:bg-white/10 dark:text-white dark:ring-white/10 dark:hover:text-sky-300"
                >
                  {watchRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/80 bg-white/70 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                    Avg Latency
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#0B1120] dark:text-white">
                    {avgMs} ms
                  </div>
                </div>
                <div className="rounded-2xl border border-white/80 bg-white/70 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                    Jitter
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-blue-600 dark:text-sky-400">
                    {jitterMs} ms
                  </div>
                </div>
                <div className="rounded-2xl border border-white/80 bg-white/70 p-3.5 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                    Packet Loss
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    0.0%
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/80 bg-white/75 p-4 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                <div className="mb-3 flex items-center justify-between text-xs text-[#475569] dark:text-slate-400">
                  <span className="inline-flex items-center gap-2 font-medium text-[#0B1120] dark:text-white">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        watchRunning
                          ? "animate-ping bg-emerald-500"
                          : "bg-slate-400"
                      }`}
                    />
                    ICMP / TCP Stream ({watchTarget})
                  </span>
                  <span className="font-mono text-[11px]">
                    Peak: {peakMs} ms
                  </span>
                </div>

                <div className="flex h-40 items-end gap-1.5">
                  {bars.map((val, idx) => {
                    const heightPct = Math.min(
                      100,
                      Math.max(16, (val / 52) * 100)
                    );
                    const spike = val > 30;
                    return (
                      <div
                        key={idx}
                        className="group relative flex h-full flex-1 flex-col justify-end"
                      >
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-md transition-all duration-300 ${
                            spike
                              ? "bg-gradient-to-t from-amber-500 to-amber-300"
                              : "bg-gradient-to-t from-blue-600 to-sky-400"
                          }`}
                        />
                        <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-[#0B1120] px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                          {val}ms
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 4: Snapshot Diff & Default Export Anonymization */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="liquid-glass liquid-glass-hover rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0B1120] dark:text-white">
                  <GitCompareArrows className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  WORKING VS. BROKEN PC DIFF
                </span>
                <button
                  type="button"
                  onClick={() => setAnonymizeReport((prev) => !prev)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    anonymizeReport
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-[#475569] dark:border-white/15 dark:bg-white/10 dark:text-slate-200"
                  }`}
                >
                  {anonymizeReport
                    ? "Default Anonymize: ON"
                    : "Opt-Out (--no-anonymize)"}
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200/80 bg-white/75 p-4 backdrop-blur-md dark:border-emerald-500/30 dark:bg-white/5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#0B1120] dark:text-white">
                      {anonymizeReport ? "HOST-OK-01" : "FIN-DESK-012"}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      WORKING
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 font-mono text-xs text-[#475569] dark:text-slate-300">
                    <div>
                      IP:{" "}
                      <span className="font-semibold text-[#0B1120] dark:text-white">
                        {anonymizeReport ? "10.x.x.42" : "10.20.4.42"}
                      </span>
                    </div>
                    <div>
                      User Path:{" "}
                      <span className="font-semibold text-[#0B1120] dark:text-white">
                        {anonymizeReport ? "C:\\Users\\[USER]" : "C:\\Users\\mchen"}
                      </span>
                    </div>
                    <div>
                      Firewall:{" "}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Domain Profile
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-rose-200/90 bg-white/75 p-4 backdrop-blur-md dark:border-rose-500/30 dark:bg-white/5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#0B1120] dark:text-white">
                      {anonymizeReport ? "HOST-FAIL-02" : "FIN-DESK-094"}
                    </span>
                    <span className="rounded-full bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300">
                      BROKEN
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 font-mono text-xs text-[#475569] dark:text-slate-300">
                    <div>
                      IP:{" "}
                      <span className="font-semibold text-[#0B1120] dark:text-white">
                        {anonymizeReport ? "192.168.x.88" : "192.168.99.88"}
                      </span>
                    </div>
                    <div>
                      VLAN:{" "}
                      <span className="rounded bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-700 dark:text-rose-300">
                        VLAN 99 (Guest)
                      </span>
                    </div>
                    <div>
                      Firewall:{" "}
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
                        Public Profile
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 ring-1 ring-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:ring-white/5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120] dark:text-white">
                  <FileText className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  Every Export Scrubbed by Default:
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-300">
                    Executive PDF
                  </span>
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    Interactive HTML
                  </span>
                  <span className="rounded-full bg-slate-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                    TXT / JSON
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="order-1 min-w-0 lg:order-2 lg:col-span-5"
          >
            <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
              <GitCompareArrows className="h-3.5 w-3.5" />
              Snapshot Diff &amp; Anonymized Exports
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
              Compare PCs &amp; Share Redacted Reports
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
              Diff working vs. failing endpoints side-by-side to isolate bad
              VLANs or strict firewall profiles. Every export now anonymizes
              IPs, hostnames, emails, tokens, webhooks, and OS path usernames by
              default—pass{" "}
              <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-sky-300">
                --no-anonymize
              </code>{" "}
              only if you explicitly opt out.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120] dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Side-by-side Working vs. Broken PC configuration diff</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Branded PDF, interactive HTML, TXT &amp; JSON export</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Automatic secret/PII masking on all exports (
                  <code className="font-mono text-xs">--no-anonymize</code>{" "}
                  opt-out)
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
