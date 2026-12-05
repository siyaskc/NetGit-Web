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
      className="relative scroll-mt-24 bg-white/75 px-4 py-20 backdrop-blur-[2px] sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-24 sm:space-y-32">
        {/* ROW 1: Text Left, Interactive Coded AI Root-Cause UI Right */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-blue-50/90 px-3 py-1 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              AI Root-Cause Engine
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] sm:text-4xl">
              Your AI Diagnostic Sidekick, Always Ready
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              When internal DNS times out, browsers, Teams, and VPNs all throw
              misleading errors. NetGit correlates all 25+ Layer 1–7 telemetry
              checks locally to mute downstream cascade noise and surface the
              exact root cause with a ready-to-run fix command.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>Suppresses cascading secondary symptom alerts</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>Zero cloud LLM calls — deterministic local reasoning</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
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
            <div className="overflow-hidden rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-5 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)] sm:p-6">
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
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 font-mono text-xs font-bold text-[#0B1120]">
                        {row.layer}
                      </span>
                      <span className="truncate text-xs font-semibold text-[#0B1120] sm:text-sm">
                        {row.title}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="hidden font-mono text-xs tabular-nums text-[#475569] sm:inline">
                        {row.ms}
                      </span>
                      {row.status === "PASS" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          PASS
                        </span>
                      )}
                      {row.status === "WARN" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-700 ring-1 ring-amber-200">
                          <AlertTriangle className="h-3 w-3" />
                          WARN
                        </span>
                      )}
                      {row.status === "FAIL" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-rose-700 ring-1 ring-rose-200">
                          <XCircle className="h-3 w-3" />
                          FAIL
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl bg-[#0B1120] p-4 text-white">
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

        {/* ROW 2: Interactive Watch Mode Graph Left, Text Right */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-5 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Activity className="h-4 w-4 text-blue-600" />
                  <span className="font-mono text-xs font-bold text-[#0B1120]">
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
                          : "bg-slate-100 text-[#475569] hover:text-[#0B1120]"
                      }`}
                    >
                      {host}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setWatchRunning((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0B1120] transition-colors hover:border-blue-300 hover:text-blue-600"
                >
                  {watchRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-blue-600" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    Avg Latency
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-[#0B1120]">
                    {avgMs} ms
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    Jitter
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-blue-600">
                    {jitterMs} ms
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    Packet Loss
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-600">
                    0.0%
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="mb-3 flex items-center justify-between text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-2 font-medium text-[#0B1120]">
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-blue-50/90 px-3 py-1 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
              <Activity className="h-3.5 w-3.5" />
              Live Watch Mode
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] sm:text-4xl">
              Catch Drops Before Users Complain
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Intermittent VoIP stutters and VPN disconnects never show up on a
              single ping. NetGit&apos;s Live Watch Mode streams sub-second
              latency, packet-loss percentage, and jitter spikes in real time so
              you spot Wi-Fi roaming drops and bufferbloat immediately.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>Continuous gateway vs. public DNS target comparison</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>Automatic visual spike alerts above latency thresholds</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>Lightweight zero-overhead sampling loop</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* ROW 3: Text Left, Report & Diff Mockup Right */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-blue-50/90 px-3 py-1 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
              <GitCompareArrows className="h-3.5 w-3.5" />
              Snapshot Diff &amp; Reports
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] sm:text-4xl">
              Compare PCs &amp; Export Executive Reports
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Why does Mary&apos;s laptop work while John&apos;s cannot reach the
              ERP server? Diff two diagnostic snapshots side-by-side to catch
              mismatched VLANs, wrong subnet masks, or strict firewall profiles
              — then export share-safe PDF, interactive HTML, or TXT reports.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#0B1120]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>
                  Side-by-side Working vs. Broken PC configuration diff
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>
                  One-click branded PDF, interactive HTML &amp; TXT export
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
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
            <div className="rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-5 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0B1120]">
                  <GitCompareArrows className="h-4 w-4 text-blue-600" />
                  WORKING VS. BROKEN PC DIFF
                </span>
                <button
                  type="button"
                  onClick={() => setAnonymizeReport((prev) => !prev)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    anonymizeReport
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-[#475569]"
                  }`}
                >
                  Anonymize IPs: {anonymizeReport ? "ON" : "OFF"}
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200/80 bg-white p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#0B1120]">
                      {anonymizeReport ? "HOST-OK-01" : "FIN-DESK-012"}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                      WORKING
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 font-mono text-xs text-[#475569]">
                    <div>
                      IP:{" "}
                      <span className="font-semibold text-[#0B1120]">
                        {anonymizeReport ? "10.x.x.42" : "10.20.4.42"}
                      </span>
                    </div>
                    <div>
                      VLAN:{" "}
                      <span className="font-semibold text-[#0B1120]">
                        VLAN 40 (Corp)
                      </span>
                    </div>
                    <div>
                      Firewall:{" "}
                      <span className="font-semibold text-emerald-700">
                        Domain Profile
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-rose-200/90 bg-white p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#0B1120]">
                      {anonymizeReport ? "HOST-FAIL-02" : "FIN-DESK-094"}
                    </span>
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700">
                      BROKEN
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 font-mono text-xs text-[#475569]">
                    <div>
                      IP:{" "}
                      <span className="font-semibold text-[#0B1120]">
                        {anonymizeReport ? "192.168.x.88" : "192.168.99.88"}
                      </span>
                    </div>
                    <div>
                      VLAN:{" "}
                      <span className="rounded bg-rose-50 px-1.5 py-0.5 font-semibold text-rose-700">
                        VLAN 99 (Guest)
                      </span>
                    </div>
                    <div>
                      Firewall:{" "}
                      <span className="rounded bg-amber-50 px-1.5 py-0.5 font-semibold text-amber-700">
                        Public Profile
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120]">
                  <FileText className="h-4 w-4 text-blue-600" />
                  Ready for Ticket Export:
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-[11px] font-semibold text-blue-600">
                    Executive PDF
                  </span>
                  <span className="rounded-full bg-sky-50 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700">
                    Interactive HTML
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-[#475569]">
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
