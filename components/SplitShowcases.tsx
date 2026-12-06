"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  GitCompareArrows,
  Pause,
  Play,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";

const FIX_COMMAND = `netsh interface ip set dns name="Ethernet" static 1.1.1.1 && ipconfig /flushdns`;

const INITIAL_BARS = [
  14, 16, 13, 15, 22, 44, 16, 14, 13, 18, 15, 34, 14, 13, 15, 16, 14, 12,
];
const NEXT_BARS = [14, 17, 13, 21, 41, 15, 13, 12, 18, 30, 14, 13];

export function SplitShowcases() {
  const [copiedFix, setCopiedFix] = useState(false);

  const [watchTarget, setWatchTarget] = useState<"192.168.1.1" | "1.1.1.1">(
    "192.168.1.1"
  );
  const [watchRunning, setWatchRunning] = useState(true);
  const [bars, setBars] = useState<number[]>(INITIAL_BARS);
  const idxRef = useRef(0);

  const [anonymizeReport, setAnonymizeReport] = useState(true);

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
        {/* ROW 1: AI Root-Cause */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI Root-Cause Engine
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
              Your AI Diagnostic Sidekick, Always Ready
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
              When internal DNS times out, browsers, Teams, and VPNs all throw
              misleading errors. NetGit correlates all 25+ Layer 1–7 telemetry
              checks locally to mute downstream cascade noise and surface the
              exact root cause with a ready-to-run fix command.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120] dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Suppresses cascading secondary symptom alerts</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Zero cloud LLM calls — deterministic local reasoning</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>One-click Copy Fix Command for Admin CMD/PowerShell</span>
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
              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI ROOT-CAUSE SUMMARY · 4 SYMPTOMS MUTED
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-medium">
                    3.8s Local Scan
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold sm:text-base">
                  Primary DNS Resolver 10.20.0.53 Unreachable — Raw TCP
                  1.1.1.1:443 Succeeded
                </p>
              </div>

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

              <div className="mt-4 overflow-hidden rounded-2xl bg-[#0B1120] p-4 text-white ring-1 ring-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    Recommended Fix Command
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

        {/* ROW 2: Live Watch Mode */}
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

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="order-1 min-w-0 lg:order-2 lg:col-span-5"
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
        </div>

        {/* ROW 3: Snapshot Diff & Executive Export */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
              <GitCompareArrows className="h-3.5 w-3.5" />
              Snapshot Diff &amp; Reports
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-4xl">
              Compare PCs &amp; Export Executive Reports
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300">
              Why does Mary&apos;s laptop work while John&apos;s cannot reach the
              ERP server? Diff two diagnostic snapshots side-by-side to catch
              mismatched VLANs, wrong subnet masks, or strict firewall profiles
              — then export share-safe PDF, interactive HTML, or TXT reports.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120] dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  Side-by-side Working vs. Broken PC configuration diff
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>
                  One-click branded PDF, interactive HTML &amp; TXT export
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                <span>Automatic hostname &amp; IP anonymization toggle</span>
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
                  Anonymize IPs: {anonymizeReport ? "ON" : "OFF"}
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
                      VLAN:{" "}
                      <span className="font-semibold text-[#0B1120] dark:text-white">
                        VLAN 40 (Corp)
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
                  Ready for Ticket Export:
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-300">
                    Executive PDF
                  </span>
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    Interactive HTML
                  </span>
                  <span className="rounded-full bg-slate-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                    Clean TXT
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
