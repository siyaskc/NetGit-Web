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
  Network,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";

const FIX_COMMAND = `netsh interface ip set dns name="Ethernet" static 1.1.1.1 && ipconfig /flushdns`;

const INITIAL_BARS = [
  14, 16, 13, 15, 22, 44, 16, 14, 13, 18, 15, 34, 14, 13, 15, 16, 14, 12,
];
const NEXT_BARS = [14, 17, 13, 21, 41, 15, 13, 12, 18, 30, 14, 13];

const TOPOLOGY_DEVICES = [
  { role: "firewall", label: "Edge FW", ip: "192.168.29.1" },
  { role: "router", label: "Core GW", ip: "10.144.12.1" },
  { role: "switch", label: "L2 Switch", ip: "192.168.29.2" },
  { role: "ap", label: "Wi-Fi AP", ip: "192.168.29.4" },
  { role: "server", label: "Local NAS", ip: "192.168.29.210" },
  { role: "workstation", label: "SIYAZ PC", ip: "192.168.29.137" },
  { role: "laptop", label: "SOC Laptop", ip: "192.168.29.104" },
] as const;

const SCAN_LAYERS = [
  { label: "IT Support · Adapter Link & ARP", checks: 7, pass: 7, warn: 0, fail: 0 },
  { label: "Networking · Gateway, Route & Path-MTU", checks: 14, pass: 13, warn: 1, fail: 0 },
  { label: "Topology · Classify Devices & SVG Map", checks: 21, pass: 19, warn: 1, fail: 1 },
  { label: "Full 360° Scan Complete", checks: 23, pass: 20, warn: 2, fail: 1 },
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
  const totalChecks = 23;
  const progressPct = Math.round((currentStage.checks / totalChecks) * 100);
  const ringCircumference = 2 * Math.PI * 52;
  const ringOffset =
    ringCircumference - (progressPct / 100) * ringCircumference;

  const avgMs = Math.round(bars.reduce((s, v) => s + v, 0) / bars.length);
  const peakMs = Math.max(...bars);
  const minMs = Math.min(...bars);
  const jitterMs = Math.max(1, Math.round((peakMs - minMs) * 0.28));
  const downloadMbps = watchTarget === "192.168.1.1" ? "94.8" : "86.4";
  const uploadMbps = watchTarget === "192.168.1.1" ? "41.2" : "38.6";

  return (
    <section
      id="features"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-24 sm:space-y-32">
        {/* ROW 1: Live Interactive Bottom-Rail AI Assistant Bot */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="skeuo-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <Bot className="h-3.5 w-3.5 text-[#A855F7]" />
              Live Bottom-Rail AI Assistant Bot
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Cursor-Tracking AI Mascot &amp; Root-Cause Engine
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              Anchored in the bottom navigation rail, NetGit&apos;s interactive
              bot tracks cursor proximity, waves hello with{" "}
              <strong className="text-white">
                &ldquo;Hi, I am your AI assistant.&rdquo;
              </strong>
              , and opens the{" "}
              <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
                AI Assistant
              </code>{" "}
              workspace with automatic PII/secret redaction.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Offline agent answers strictly from local telemetry (0 bytes sent)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Cursor glance, hello wave &amp; reduced-motion friendly animation
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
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
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="skeuo-card skeuo-interactive overflow-hidden rounded-[22px] p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <Sparkles className="h-4 w-4 text-[#A855F7]" />
                  <span>NAV-RAIL BOT · AI ASSISTANT</span>
                </div>
                <div className="skeuo-well inline-flex rounded-full p-0.5">
                  <button
                    type="button"
                    onClick={() => setAiMode("offline")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      aiMode === "offline"
                        ? "btn-violet text-white"
                        : "text-[#8E92A4] hover:text-white"
                    }`}
                  >
                    Offline Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiMode("byok")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      aiMode === "byok"
                        ? "btn-violet text-white"
                        : "text-[#8E92A4] hover:text-white"
                    }`}
                  >
                    BYOK Cloud Preview
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D8B4FE]/30 bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#6D28D9] p-4 text-white shadow-[0_8px_22px_rgba(147,51,234,0.36)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F3E8FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {aiMode === "offline"
                      ? "OFFLINE ROOT-CAUSE SUMMARY · 0 BYTES SENT"
                      : "BYOK REDACTION PREVIEW · VERIFIED BEFORE SEND"}
                  </span>
                  <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F3E8FF]">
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
                      className="skeuo-well flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="pill-violet shrink-0 rounded-lg px-2 py-1 font-mono text-xs font-bold">
                          {row.layer}
                        </span>
                        <span className="truncate text-xs font-semibold text-[#F3F4F6] sm:text-sm">
                          {row.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="hidden font-mono text-xs tabular-nums text-[#8E92A4] sm:inline">
                          {row.ms}
                        </span>
                        {row.status === "PASS" && (
                          <span className="pill-pass inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                            <CheckCircle2 className="h-3 w-3" />
                            PASS
                          </span>
                        )}
                        {row.status === "WARN" && (
                          <span className="pill-warn inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                            <AlertTriangle className="h-3 w-3" />
                            WARN
                          </span>
                        )}
                        {row.status === "FAIL" && (
                          <span className="pill-fail inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                            <XCircle className="h-3 w-3" />
                            FAIL
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="skeuo-well mt-4 space-y-2.5 rounded-2xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-[#A855F7]" />
                      Preview Outbound BYOK Prompt (Redacted Automatically)
                    </span>
                    <span className="pill-pass rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold">
                      PII &amp; SECRETS SCRUBBED
                    </span>
                  </div>
                  <div className="space-y-1.5 font-mono text-xs text-[#8E92A4]">
                    <div>
                      Host &amp; Path:{" "}
                      <span className="font-semibold text-white">
                        [HOST-1] · C:\Users\[REDACTED_USER]\NetGit
                      </span>
                    </div>
                    <div>
                      Internal IP:{" "}
                      <span className="font-semibold text-white">
                        [INTERNAL_IP_1] (DNS UDP/53 timeout)
                      </span>
                    </div>
                    <div>
                      API / Webhook / Email:{" "}
                      <span className="font-semibold text-[#34D399]">
                        [REDACTED_SECRET] · [REDACTED_WEBHOOK] · [REDACTED_EMAIL]
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="skeuo-well mt-4 overflow-hidden rounded-2xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8E92A4]">
                    <Terminal className="h-3.5 w-3.5 text-[#A855F7]" />
                    AI Remediation Guidance
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyFix}
                    className="btn-violet inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                  >
                    {copiedFix ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Fix Command</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2.5 max-w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-[#DDD6FE] sm:break-words">
                  {FIX_COMMAND}
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 2: Structural Pictorial Topology & Full 360° Ring */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="skeuo-card skeuo-interactive rounded-[22px] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <Network className="h-4 w-4 text-[#A855F7]" />
                  RUN TOPOLOGY SCAN · SVG STRUCTURAL MAP
                </span>
                <button
                  type="button"
                  onClick={handleToggleScan}
                  className="btn-violet inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-white"
                >
                  {scanActive ? (
                    <>
                      <XCircle className="h-3.5 w-3.5 text-[#FB7185]" />
                      <span>Cancel</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Simulate Ring Scan</span>
                    </>
                  )}
                </button>
              </div>

              <div className="skeuo-well mt-5 grid items-center gap-5 rounded-2xl p-5 sm:grid-cols-12">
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
                      stroke="#242731"
                      strokeWidth="9"
                      fill="none"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="url(#scanVioletRingGrad)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      style={{
                        filter: "drop-shadow(0 0 7px rgba(168,85,247,0.72))",
                      }}
                      className="transition-all duration-500 ease-out"
                    />
                    <defs>
                      <linearGradient
                        id="scanVioletRingGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#9333EA" />
                        <stop offset="100%" stopColor="#C084FC" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-lg font-bold tabular-nums text-white">
                      {currentStage.checks} / {totalChecks}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#8E92A4]">
                      {elapsedSec.toFixed(1)}s elapsed
                    </span>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-7">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
                      Active Layer
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-white">
                      {currentStage.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="pill-pass rounded-xl px-3 py-2 text-center">
                      <div className="font-mono text-base font-bold tabular-nums text-[#34D399]">
                        {currentStage.pass}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-[#34D399]/80">
                        PASS
                      </div>
                    </div>
                    <div className="pill-warn rounded-xl px-3 py-2 text-center">
                      <div className="font-mono text-base font-bold tabular-nums text-[#FBBF24]">
                        {currentStage.warn}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-[#FBBF24]/80">
                        WARN
                      </div>
                    </div>
                    <div className="pill-fail rounded-xl px-3 py-2 text-center">
                      <div className="font-mono text-base font-bold tabular-nums text-[#FB7185]">
                        {currentStage.fail}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-[#FB7185]/80">
                        FAIL
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Structural Pictorial SVG Topology Strip */}
              <div className="skeuo-well mt-4 rounded-2xl p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                  <span>Classified Network Device Graph</span>
                  <span className="text-[#C084FC]">7 Device Roles</span>
                </div>

                {/* Lightweight Interactive Structural SVG Flow */}
                <svg
                  viewBox="0 0 560 88"
                  className="mb-3 h-20 w-full"
                  aria-label="Structural pictorial network topology diagram"
                >
                  <line
                    x1="60"
                    y1="44"
                    x2="500"
                    y2="44"
                    stroke="#8B5CF6"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                  />
                  {[
                    { x: 60, role: "FIREWALL" },
                    { x: 165, role: "ROUTER" },
                    { x: 280, role: "SWITCH" },
                    { x: 390, role: "AP / SERVER" },
                    { x: 500, role: "PC / LAPTOP" },
                  ].map((node) => (
                    <g key={node.role}>
                      <rect
                        x={node.x - 42}
                        y="18"
                        width="84"
                        height="52"
                        rx="12"
                        fill="#1E2026"
                        stroke="#A855F7"
                        strokeWidth="1.5"
                      />
                      <circle cx={node.x} cy="34" r="5" fill="#C084FC" />
                      <text
                        x={node.x}
                        y="56"
                        textAnchor="middle"
                        fill="#F3F4F6"
                        fontSize="8.5"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {node.role}
                      </text>
                    </g>
                  ))}
                </svg>

                <div className="flex flex-wrap gap-1.5">
                  {TOPOLOGY_DEVICES.map((dev) => (
                    <span
                      key={dev.role}
                      className="rounded-lg bg-[#1E2026] px-2.5 py-1 font-mono text-[10px] text-[#F3F4F6] ring-1 ring-white/10"
                    >
                      <span className="text-[#C084FC]">{dev.role}</span> ·{" "}
                      {dev.label}
                    </span>
                  ))}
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
            <span className="skeuo-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <Network className="h-3.5 w-3.5 text-[#A855F7]" />
              Structural Pictorial Topology
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Device Classification &amp; SVG Topology Map
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              In{" "}
              <code className="font-mono text-xs text-[#C084FC]">
                Run Topology Scan
              </code>
              , NetGit automatically classifies detected gateways and LAN
              neighbors into{" "}
              <code className="font-mono text-xs text-[#C084FC]">
                router, firewall, switch, ap, server, workstation, laptop
              </code>{" "}
              and renders an interactive SVG structural diagram alongside Gateway
              MAC, VLAN, and MTU details.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Interactive SVG structural network diagram</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Honors raw vs. anonymized copy mode in Topology</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Supports <code className="font-mono text-xs text-[#C084FC]">NETGIT_NO_EFFECTS=1</code> reduced motion
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* ROW 3: Watch Board Network Telemetry */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="skeuo-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <Activity className="h-3.5 w-3.5 text-[#A855F7]" />
              Watch Board Network Telemetry
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Live Throughput, Peak Speed &amp; Jitter Telemetry
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              Watch Mode streams{" "}
              <strong className="text-white">Average Latency</strong>,{" "}
              <strong className="text-white">Live Jitter</strong>,{" "}
              <strong className="text-white">Download / Upload Mbps</strong>,{" "}
              <strong className="text-white">Peak Speed</strong>, and{" "}
              <strong className="text-white">Active Link Speed</strong>{" "}
              across up to 6 targets simultaneously—complete with{" "}
              <code className="font-mono text-xs text-[#C084FC]">STOPPED</code>{" "}
              badges and drop/recovery transition timelines.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Live Download / Upload Mbps &amp; Peak throughput</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Active NIC link-speed baseline &amp; RTT jitter bars</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Drop/recovery state transitions + one-click Copy Log</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="skeuo-card skeuo-interactive rounded-[22px] p-5 sm:p-6">
              <div className="skeuo-well flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Activity className="h-4 w-4 text-[#A855F7]" />
                  <span className="font-mono text-xs font-bold text-white">
                    WATCH BOARD
                  </span>
                  {(["192.168.1.1", "1.1.1.1"] as const).map((host) => (
                    <button
                      key={host}
                      type="button"
                      onClick={() => setWatchTarget(host)}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                        watchTarget === host
                          ? "btn-violet text-white"
                          : "bg-[#1E2026] text-[#8E92A4] hover:text-white"
                      }`}
                    >
                      {host}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setWatchRunning((prev) => !prev)}
                  className="btn-skeuo inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                >
                  {watchRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#A855F7]" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#34D399]" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="skeuo-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Avg Latency
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums text-white">
                    {avgMs} ms
                  </div>
                </div>
                <div className="skeuo-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Live Jitter
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#C084FC]">
                    {jitterMs} ms
                  </div>
                </div>
                <div className="skeuo-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Down / Up
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-[#34D399]">
                    {downloadMbps}/{uploadMbps}
                  </div>
                </div>
                <div className="skeuo-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Peak · Link
                  </div>
                  <div
                    className={`mt-1 font-mono text-base font-bold tabular-nums ${
                      watchRunning ? "text-white" : "text-[#FBBF24]"
                    }`}
                  >
                    {watchRunning ? "102 Mbps · 1G" : "STOPPED"}
                  </div>
                </div>
              </div>

              <div className="skeuo-well mt-4 rounded-2xl p-4">
                <div className="mb-3 flex items-center justify-between text-xs text-[#8E92A4]">
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        watchRunning
                          ? "animate-ping bg-[#A855F7]"
                          : "bg-[#626678]"
                      }`}
                    />
                    ICMP / Throughput Stream ({watchTarget})
                  </span>
                  <span className="font-mono text-[11px]">
                    Peak RTT: {peakMs} ms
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
                              ? "bg-gradient-to-t from-[#F59E0B] to-[#FDE68A] shadow-[0_0_10px_rgba(251,191,36,0.45)]"
                              : "bg-gradient-to-t from-[#7C3AED] via-[#8B5CF6] to-[#C084FC] shadow-[0_0_12px_rgba(139,92,246,0.45)]"
                          }`}
                        />
                        <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-[#0D0E12] px-1.5 py-0.5 font-mono text-[10px] text-white ring-1 ring-white/10 opacity-0 transition-opacity group-hover:opacity-100">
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

        {/* ROW 4: UI-Styled Interactive PDF Reports & Compare PCs */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="skeuo-card skeuo-interactive rounded-[22px] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <GitCompareArrows className="h-4 w-4 text-[#A855F7]" />
                  INTERACTIVE PDF &amp; COMPARE PCS DIFF
                </span>
                <button
                  type="button"
                  onClick={() => setAnonymizeReport((prev) => !prev)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    anonymizeReport
                      ? "btn-violet text-white"
                      : "btn-skeuo text-[#F3F4F6]"
                  }`}
                >
                  {anonymizeReport
                    ? "Default Anonymize: ON"
                    : "Opt-Out (--no-anonymize)"}
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="skeuo-well rounded-2xl border border-[#34D399]/30 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-white">
                      {anonymizeReport ? "HOST-OK-01" : "FIN-DESK-012"}
                    </span>
                    <span className="pill-pass rounded-full px-2 py-0.5 font-mono text-[10px] font-bold">
                      WORKING
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 font-mono text-xs text-[#8E92A4]">
                    <div>
                      IP:{" "}
                      <span className="font-semibold text-white">
                        {anonymizeReport ? "10.x.x.42" : "10.20.4.42"}
                      </span>
                    </div>
                    <div>
                      User Path:{" "}
                      <span className="font-semibold text-white">
                        {anonymizeReport ? "C:\\Users\\[USER]" : "C:\\Users\\mchen"}
                      </span>
                    </div>
                    <div>
                      Firewall:{" "}
                      <span className="font-semibold text-[#34D399]">
                        Domain Profile
                      </span>
                    </div>
                  </div>
                </div>

                <div className="skeuo-well rounded-2xl border border-[#FB7185]/30 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-white">
                      {anonymizeReport ? "HOST-FAIL-02" : "FIN-DESK-094"}
                    </span>
                    <span className="pill-fail rounded-full px-2 py-0.5 font-mono text-[10px] font-bold">
                      BROKEN
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 font-mono text-xs text-[#8E92A4]">
                    <div>
                      IP:{" "}
                      <span className="font-semibold text-white">
                        {anonymizeReport ? "192.168.x.88" : "192.168.99.88"}
                      </span>
                    </div>
                    <div>
                      VLAN:{" "}
                      <span className="pill-fail rounded px-1.5 py-0.5 font-semibold">
                        VLAN 99 (Guest)
                      </span>
                    </div>
                    <div>
                      Firewall:{" "}
                      <span className="pill-warn rounded px-1.5 py-0.5 font-semibold">
                        Public Profile
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="skeuo-well mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <FileText className="h-4 w-4 text-[#A855F7]" />
                  Dark &amp; Violet Quick-Jump Export:
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="pill-violet rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                    Quick-Jump PDF
                  </span>
                  <span className="pill-violet rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                    Interactive HTML
                  </span>
                  <span className="rounded-full bg-[#1E2026] px-3 py-1 font-mono text-[11px] font-semibold text-[#8E92A4] ring-1 ring-white/10">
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
            <span className="skeuo-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <FileText className="h-3.5 w-3.5 text-[#A855F7]" />
              UI-Styled Interactive PDFs &amp; Diff
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Dark-Violet Executive PDF Reports &amp; Diff
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              Export redesigned matte-charcoal &amp; electric-violet PDF
              executive reports with clickable quick-jump sections directly from
              scans—while default anonymization scrubs PII, tokens, emails, and
              paths unless you pass{" "}
              <code className="rounded bg-[#121318] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C084FC]">
                --no-anonymize
              </code>
              .
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Clickable internal section links in PDF &amp; HTML</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Compare PCs diff warns cleanly on anonymized files</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Automatic secret/PII masking on all exports (
                  <code className="font-mono text-xs text-[#C084FC]">
                    --no-anonymize
                  </code>{" "}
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
