"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  Languages,
  Network,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Terminal,
  Ticket,
  XCircle,
} from "lucide-react";

const FIX_COMMAND = `netsh interface ip set dns name="Ethernet" static 1.1.1.1 && ipconfig /flushdns`;
const IT_TICKET_TEXT = `[NetGit IT Support Ticket · Privacy Guard Masked]
Host: [HOST-1] | Interface: Wi-Fi | IP: [INTERNAL_IP_1]
Topology: 6 peers discovered (This Device highlighted)
Endpoint Posture: 1 WARN (Firewall Public profile) · 2 skipped (UAC optional)
Finding: DNS resolver [DNS_IP_1] timed out; raw TCP 1.1.1.1:443 OK.`;

const INITIAL_BARS = [
  14, 16, 13, 15, 22, 44, 16, 14, 13, 18, 15, 34, 14, 13, 15, 16, 14, 12,
];
const NEXT_BARS = [14, 17, 13, 21, 41, 15, 13, 12, 18, 30, 14, 13];

const TOPOLOGY_PEERS = [
  {
    hostname: "edge-gw.local",
    ip: "198.51.100.1",
    role: "firewall",
    source: "ARP / GW",
    isThisDevice: false,
  },
  {
    hostname: "core-sw01.local",
    ip: "198.51.100.2",
    role: "switch",
    source: "netdiscover",
    isThisDevice: false,
  },
  {
    hostname: "ap-floor2.local",
    ip: "198.51.100.4",
    role: "ap",
    source: "ip neigh",
    isThisDevice: false,
  },
  {
    hostname: "WS-SAMPLE-01",
    ip: "198.51.100.42",
    role: "workstation",
    source: "This Device",
    isThisDevice: true,
  },
  {
    hostname: "filesrv.local",
    ip: "198.51.100.20",
    role: "server",
    source: "Get-NetNeighbor",
    isThisDevice: false,
  },
] as const;

const SCAN_LAYERS = [
  {
    label: "IT Support · Adapter, IP, Gateway & DNS (3 modules)",
    checks: 7,
    pass: 7,
    warn: 0,
    fail: 0,
  },
  {
    label: "Networking · Path-MTU, Multi-Hop & Watch (3 modules)",
    checks: 13,
    pass: 12,
    warn: 1,
    fail: 0,
  },
  {
    label: "Topology · netdiscover / Get-NetNeighbor (2 modules)",
    checks: 17,
    pass: 16,
    warn: 1,
    fail: 0,
  },
  {
    label: "Security & Reports · 11 Modules / 23 Core Checks Complete",
    checks: 23,
    pass: 20,
    warn: 2,
    fail: 1,
  },
];

type AiPromptKey = "root-cause" | "it-ticket" | "dns-fix";
type ReportFormat = "xml" | "html" | "pdf";

export function SplitShowcases() {
  const [aiLang, setAiLang] = useState<"en" | "ml">("en");
  const [aiPrompt, setAiPrompt] = useState<AiPromptKey>("root-cause");
  const [privacyGuardAi, setPrivacyGuardAi] = useState(true);
  const [copiedAi, setCopiedAi] = useState(false);

  const [scanActive, setScanActive] = useState(false);
  const [scanStageIdx, setScanStageIdx] = useState(3);
  const [elapsedSec, setElapsedSec] = useState(3.4);
  const [topoMode, setTopoMode] = useState<"linux" | "windows">("linux");

  const [watchTarget, setWatchTarget] = useState<"192.168.1.1" | "1.1.1.1">(
    "192.168.1.1"
  );
  const [watchRunning, setWatchRunning] = useState(true);
  const [bars, setBars] = useState<number[]>(INITIAL_BARS);
  const idxRef = useRef(0);

  const [reportFormat, setReportFormat] = useState<ReportFormat>("xml");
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
      setElapsedSec((prev) => Number(Math.min(3.4, prev + 0.8).toFixed(1)));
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

  const aiCopyTarget = aiPrompt === "it-ticket" ? IT_TICKET_TEXT : FIX_COMMAND;

  const handleCopyAi = async () => {
    try {
      await navigator.clipboard.writeText(aiCopyTarget);
    } catch {
      // Visual confirmation fallback
    }
    setCopiedAi(true);
    window.setTimeout(() => setCopiedAi(false), 1800);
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

  const getAiResponse = () => {
    if (aiLang === "ml") {
      if (aiPrompt === "it-ticket") {
        return "IT സപ്പോർട്ട് ടിക്കറ്റ് സംഗ്രഹം (Privacy Guard ON): ഹോസ്റ്റ് [HOST-1], സബ്നെറ്റ് പീയറുകൾ: 6 (ഈ ഉപകരണം അടയാളപ്പെടുത്തിയിരിക്കുന്നു). പ്രാഥമിക DNS [DNS_IP_1] പരാജയപ്പെട്ടു; നേരിട്ടുള്ള TCP/443 ലഭ്യമാണ്.";
      }
      if (aiPrompt === "dns-fix") {
        return "ശുപാർശ ചെയ്യുന്ന പരിഹാരം: ഫയർവാൾ പ്രൊഫൈൽ പരിശോധിച്ച് പ്രാഥമിക DNS മാറ്റുക, തുടർന്ന് `ipconfig /flushdns` പ്രവർത്തിപ്പിക്കുക.";
      }
      return "റൂട്ട്-കോസ് കണ്ടെത്തൽ: ലെയർ 1–3 കണക്റ്റിവിറ്റി ശരിയാണ്, പക്ഷേ DNS 10.10.20.53 പ്രതികരിക്കുന്നില്ല (ടോപ്പോളജി: 6 ഉപകരണങ്ങൾ, എൻഡ്‌പോയിന്റ് മുന്നറിയിപ്പ്: 1).";
    }

    if (aiPrompt === "it-ticket") {
      return "Ready-to-paste IT Support ticket redacted by Privacy Guard: [HOST-1] on [INTERNAL_IP_1] · 6 topology peers (This Device highlighted) · 1 endpoint warning · DNS UDP/53 timeout isolated.";
    }
    if (aiPrompt === "dns-fix") {
      return "Switch primary DNS to 1.1.1.1 or repair corporate resolver 10.10.20.53, flush DNS cache, and re-run IT Support DNS split test.";
    }
    return "Layers 1–3 routing and raw TCP/443 egress succeeded across WS-SAMPLE-01 (6 topology peers mapped, 1 endpoint firewall warning). Timeouts isolate cleanly to primary DNS 10.10.20.53.";
  };

  return (
    <section
      id="features"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-24 sm:space-y-32">
        {/* ROW 1: Interactive Bilingual AI Assistant (EN / മലയാളം) */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="surface-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <Languages className="h-3.5 w-3.5 text-[#A855F7]" />
              Interactive Bilingual AI Assistant (EN / മലയാളം)
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Live Diagnostics Awareness &amp; IT Ticket Prep
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              NetGit&apos;s assistant reads live host identity, active IP,
              topology peer count, and endpoint posture findings to explain
              failures, draft redacted IT Support tickets, and switch between{" "}
              <strong className="text-white">English</strong> and{" "}
              <strong className="text-white">മലയാളം (Malayalam)</strong> in one
              click.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Live awareness of host, IP, topology peers &amp; endpoint
                  posture
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Clickable quick-action prompts &amp; redacted IT Support
                  tickets
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Privacy Guard anonymizes hosts, IPs &amp; secrets before send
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
            <div className="surface-card surface-interactive overflow-hidden rounded-[22px] p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <Bot className="h-4 w-4 text-[#A855F7]" />
                  <span>AI ASSISTANT · LIVE CONTEXT</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Language Switcher EN / മലയാളം */}
                  <div
                    className="surface-well inline-flex rounded-full p-0.5"
                    role="group"
                    aria-label="AI Assistant Language"
                  >
                    <button
                      type="button"
                      onClick={() => setAiLang("en")}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        aiLang === "en"
                          ? "btn-accent text-white"
                          : "text-[#8E92A4] hover:text-white"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setAiLang("ml")}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        aiLang === "ml"
                          ? "btn-accent text-white"
                          : "text-[#8E92A4] hover:text-white"
                      }`}
                    >
                      മലയാളം
                    </button>
                  </div>

                  {/* Privacy Guard Switch */}
                  <button
                    type="button"
                    onClick={() => setPrivacyGuardAi((prev) => !prev)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      privacyGuardAi
                        ? "pill-pass"
                        : "btn-surface text-[#8E92A4]"
                    }`}
                  >
                    Privacy Guard: {privacyGuardAi ? "ON" : "Raw"}
                  </button>
                </div>
              </div>

              {/* Live Aware Telemetry Strip */}
              <div className="surface-well mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl px-3.5 py-2 font-mono text-[11px] text-[#C084FC]">
                <span>
                  Host:{" "}
                  <strong className="text-white">
                    {privacyGuardAi ? "[HOST-1]" : "WS-SAMPLE-01"}
                  </strong>
                </span>
                <span className="text-[#626678]">·</span>
                <span>
                  IP:{" "}
                  <strong className="text-white">
                    {privacyGuardAi ? "[INTERNAL_IP_1]" : "198.51.100.42"}
                  </strong>
                </span>
                <span className="text-[#626678]">·</span>
                <span>
                  Topology: <strong className="text-white">6 peers</strong>
                </span>
                <span className="text-[#626678]">·</span>
                <span>
                  Endpoint: <strong className="text-[#FBBF24]">1 WARN</strong>
                </span>
              </div>

              {/* Quick Action Prompts */}
              <div className="mb-3 flex flex-wrap gap-2">
                {(
                  [
                    { id: "root-cause", label: "Explain Root Cause" },
                    { id: "it-ticket", label: "Draft IT Support Ticket" },
                    { id: "dns-fix", label: "DNS Remediation" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAiPrompt(item.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      aiPrompt === item.id
                        ? "btn-accent text-white"
                        : "btn-surface text-[#8E92A4] hover:text-white"
                    }`}
                  >
                    {item.id === "it-ticket" ? (
                      <Ticket className="h-3 w-3" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* AI Response Box */}
              <div className="rounded-2xl border border-[#D8B4FE]/30 bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#6D28D9] p-4 text-white shadow-[0_8px_22px_rgba(147,51,234,0.36)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F3E8FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {aiLang === "ml"
                      ? "മലയാളം ASSISTANT RESPONSE"
                      : "ASSISTANT ANALYSIS"}
                  </span>
                  <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F3E8FF]">
                    {privacyGuardAi ? "Redacted Context" : "Local Raw"}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed">
                  {getAiResponse()}
                </p>
              </div>

              {/* Command or Ticket Output */}
              <div className="surface-well mt-4 overflow-hidden rounded-2xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8E92A4]">
                    <Terminal className="h-3.5 w-3.5 text-[#A855F7]" />
                    {aiPrompt === "it-ticket"
                      ? "Redacted IT Support Ticket Summary"
                      : "Suggested CLI Remediation"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAi}
                    className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                  >
                    {copiedAi ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>
                          {aiPrompt === "it-ticket"
                            ? "Copy Ticket"
                            : "Copy Fix Command"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2.5 max-w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-[#DDD6FE] sm:break-words">
                  {aiCopyTarget}
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 2: netdiscover-Driven Topology Map & 11-Module 360° Ring */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="surface-card surface-interactive rounded-[22px] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <Network className="h-4 w-4 text-[#A855F7]" />
                  NETDISCOVER TOPOLOGY &amp; 360° RING
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="surface-well inline-flex rounded-full p-0.5">
                    <button
                      type="button"
                      onClick={() => setTopoMode("linux")}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        topoMode === "linux"
                          ? "btn-accent text-white"
                          : "text-[#8E92A4] hover:text-white"
                      }`}
                    >
                      Linux (netdiscover)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTopoMode("windows")}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        topoMode === "windows"
                          ? "btn-accent text-white"
                          : "text-[#8E92A4] hover:text-white"
                      }`}
                    >
                      Win (Get-NetNeighbor)
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleScan}
                    className="btn-accent inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                  >
                    {scanActive ? (
                      <>
                        <XCircle className="h-3.5 w-3.5 text-[#FB7185]" />
                        <span>Cancel</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Simulate Scan</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 11-Module / 23-Check Progress Ring */}
              <div className="surface-well mt-4 grid items-center gap-5 rounded-2xl p-4 sm:grid-cols-12">
                <div className="relative mx-auto flex h-28 w-28 items-center justify-center sm:col-span-4">
                  <svg
                    className="h-28 w-28 -rotate-90"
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
                      stroke="url(#scanRingGrad)"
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
                        id="scanRingGrad"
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
                    <span className="font-mono text-base font-bold tabular-nums text-white">
                      {currentStage.checks} / {totalChecks}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#8E92A4]">
                      {elapsedSec.toFixed(1)}s
                    </span>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-8">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
                      {topoMode === "linux"
                        ? "Linux Peer Discovery: netdiscover (fallback: ip neigh)"
                        : "Windows Peer Discovery: Get-NetNeighbor + Sweep"}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-white">
                      {currentStage.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="pill-pass rounded-xl px-3 py-1.5 text-center">
                      <div className="font-mono text-sm font-bold tabular-nums text-[#34D399]">
                        {currentStage.pass}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-[#34D399]/80">
                        PASS
                      </div>
                    </div>
                    <div className="pill-warn rounded-xl px-3 py-1.5 text-center">
                      <div className="font-mono text-sm font-bold tabular-nums text-[#FBBF24]">
                        {currentStage.warn}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-[#FBBF24]/80">
                        WARN
                      </div>
                    </div>
                    <div className="pill-fail rounded-xl px-3 py-1.5 text-center">
                      <div className="font-mono text-sm font-bold tabular-nums text-[#FB7185]">
                        {currentStage.fail}
                      </div>
                      <div className="font-mono text-[10px] font-semibold text-[#FB7185]/80">
                        FAIL
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Topology Diagram + Peer Table with Highlighted "This Device" */}
              <div className="surface-well mt-4 rounded-2xl p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                  <span>Resolved Subnet Peer Map &amp; Table</span>
                  <span className="pill-accent rounded-full px-2 py-0.5 text-[10px] font-bold">
                    This Device Highlighted
                  </span>
                </div>

                <svg
                  viewBox="0 0 560 88"
                  className="mb-3 h-20 w-full"
                  aria-label="Subnet peer topology map highlighting This Device"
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
                    { x: 60, label: "edge-gw", sub: "FIREWALL", self: false },
                    { x: 165, label: "core-sw01", sub: "SWITCH", self: false },
                    { x: 280, label: "ap-floor2", sub: "WI-FI AP", self: false },
                    {
                      x: 390,
                      label: "WS-SAMPLE",
                      sub: "THIS DEVICE",
                      self: true,
                    },
                    { x: 500, label: "filesrv", sub: "SERVER", self: false },
                  ].map((node) => (
                    <g key={node.label}>
                      <rect
                        x={node.x - 45}
                        y="16"
                        width="90"
                        height="56"
                        rx="12"
                        fill={node.self ? "#2A1948" : "#1E2026"}
                        stroke={node.self ? "#34D399" : "#A855F7"}
                        strokeWidth={node.self ? "2.2" : "1.4"}
                      />
                      <circle
                        cx={node.x}
                        cy="31"
                        r="4.5"
                        fill={node.self ? "#34D399" : "#C084FC"}
                      />
                      <text
                        x={node.x}
                        y="49"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="8"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {node.label}
                      </text>
                      <text
                        x={node.x}
                        y="62"
                        textAnchor="middle"
                        fill={node.self ? "#34D399" : "#C084FC"}
                        fontSize="7"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {node.sub}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* Peer Table */}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] text-[#8E92A4]">
                        <th className="py-1.5 pr-3 font-semibold">Hostname</th>
                        <th className="py-1.5 pr-3 font-semibold">IP</th>
                        <th className="py-1.5 pr-3 font-semibold">Role</th>
                        <th className="py-1.5 font-semibold">Source</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {TOPOLOGY_PEERS.map((peer) => (
                        <tr
                          key={peer.ip}
                          className={
                            peer.isThisDevice
                              ? "bg-[#8B5CF6]/15 text-white"
                              : "text-[#8E92A4]"
                          }
                        >
                          <td className="py-1.5 pr-3 font-semibold text-white">
                            {peer.hostname}
                            {peer.isThisDevice && (
                              <span className="pill-pass ml-2 inline-block rounded-full px-1.5 py-0.5 text-[9px] font-bold">
                                This Device
                              </span>
                            )}
                          </td>
                          <td className="py-1.5 pr-3">{peer.ip}</td>
                          <td className="py-1.5 pr-3 text-[#C084FC]">
                            {peer.role}
                          </td>
                          <td className="py-1.5">{peer.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
            <span className="surface-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <Network className="h-3.5 w-3.5 text-[#A855F7]" />
              netdiscover Peer Discovery
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Subnet Topology Map With Resolved Hostnames
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              Uses{" "}
              <code className="font-mono text-xs text-[#C084FC]">
                netdiscover
              </code>{" "}
              on Linux (falling back cleanly to{" "}
              <code className="font-mono text-xs text-[#C084FC]">ip neigh</code>
              ) and{" "}
              <code className="font-mono text-xs text-[#C084FC]">
                Get-NetNeighbor
              </code>{" "}
              plus active subnet sweeps on Windows—resolving peer hostnames and
              pinpointing <strong className="text-white">This Device</strong> in
              both the topology diagram and peer table.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Linux <code className="font-mono text-xs">netdiscover</code>{" "}
                  with automatic <code className="font-mono text-xs">ip neigh</code>{" "}
                  fallback
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Windows <code className="font-mono text-xs">Get-NetNeighbor</code>{" "}
                  &amp; active subnet sweep integration
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Distinct <strong>This Device</strong> highlight in map and
                  table
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* ROW 3: Watch Telemetry + Nmap & Wireshark/TShark Integrations */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="surface-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <Activity className="h-3.5 w-3.5 text-[#A855F7]" />
              Cross-Platform Packet &amp; Watch Tools
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Nmap, Wireshark/TShark &amp; Live Watch Board
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              Monitor real-time latency, jitter, throughput (Mbps), and link
              speed across targets—and trigger built-in{" "}
              <strong className="text-white">Nmap</strong> and{" "}
              <strong className="text-white">Wireshark / TShark</strong>{" "}
              workflows with identical behavior on Windows and Linux (via
              native UI or <code className="font-mono text-xs text-[#C084FC]">localhost</code> browser GUI).
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>Built-in Nmap &amp; Wireshark / TShark workflows</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  On-demand UAC elevation for privileged raw packet inspection
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Full Windows &amp; Linux (<code className="font-mono text-xs">localhost</code> GUI) parity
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
            <div className="surface-card surface-interactive rounded-[22px] p-5 sm:p-6">
              <div className="surface-well flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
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
                          ? "btn-accent text-white"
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
                  className="btn-surface inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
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
                <div className="surface-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Avg Latency
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums text-white">
                    {avgMs} ms
                  </div>
                </div>
                <div className="surface-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Live Jitter
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#C084FC]">
                    {jitterMs} ms
                  </div>
                </div>
                <div className="surface-well rounded-2xl p-3">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8E92A4]">
                    Down / Up
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-[#34D399]">
                    {downloadMbps}/{uploadMbps}
                  </div>
                </div>
                <div className="surface-well rounded-2xl p-3">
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

              <div className="surface-well mt-4 rounded-2xl p-4">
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

                <div className="flex h-36 items-end gap-1.5">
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

              {/* Cross-Platform Integrations Bar */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                <div className="surface-well rounded-xl px-3 py-2.5 font-mono text-[11px]">
                  <div className="font-bold text-white">Nmap Probe</div>
                  <div className="mt-0.5 text-[#8E92A4]">
                    Service &amp; OS detection (UAC optional)
                  </div>
                </div>
                <div className="surface-well rounded-xl px-3 py-2.5 font-mono text-[11px]">
                  <div className="font-bold text-white">Wireshark / TShark</div>
                  <div className="mt-0.5 text-[#8E92A4]">
                    Scoped interface capture &amp; PCAP
                  </div>
                </div>
                <div className="surface-well rounded-xl px-3 py-2.5 font-mono text-[11px]">
                  <div className="font-bold text-white">Linux localhost GUI</div>
                  <div className="mt-0.5 text-[#8E92A4]">
                    Full parity across OS builds
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 4: Endpoint Security Findings, Skipped Reasons & Inline XML / HTML / PDF */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="order-2 min-w-0 lg:order-1 lg:col-span-7"
          >
            <div className="surface-card surface-interactive rounded-[22px] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <FileCode2 className="h-4 w-4 text-[#A855F7]" />
                  ENDPOINT POSTURE &amp; INLINE XML / HTML / PDF
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="surface-well inline-flex rounded-full p-0.5"
                    role="group"
                    aria-label="Inline report format"
                  >
                    {(["xml", "html", "pdf"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setReportFormat(fmt)}
                        className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase ${
                          reportFormat === fmt
                            ? "btn-accent text-white"
                            : "text-[#8E92A4] hover:text-white"
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setAnonymizeReport((prev) => !prev)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      anonymizeReport
                        ? "btn-accent text-white"
                        : "btn-surface text-[#F3F4F6]"
                    }`}
                  >
                    {anonymizeReport
                      ? "Privacy Guard: ON"
                      : "Raw (--no-anonymize)"}
                  </button>
                </div>
              </div>

              {/* Endpoint Security Findings & Skipped-Check Reason Rows */}
              <div className="mt-4 space-y-2">
                <div className="surface-well flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-white">
                    Windows Firewall Public Profile Inbound Audit
                  </span>
                  <span className="pill-warn shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold">
                    WARN
                  </span>
                </div>
                <div className="surface-well flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#A855F7]/30 px-3.5 py-2.5 text-xs">
                  <div>
                    <div className="font-medium text-white">
                      Raw BitLocker Volume Protector &amp; LSA Secrets
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#8E92A4]">
                      Reason: Running as standard user (asInvoker) — click Elevate
                      UAC to inspect
                    </div>
                  </div>
                  <span className="pill-accent shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold">
                    SKIPPED (UAC)
                  </span>
                </div>
              </div>

              {/* Inline Format View Preview */}
              <div className="surface-well mt-4 overflow-hidden rounded-2xl p-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#8E92A4]">
                  <span>
                    Inline {reportFormat.toUpperCase()} Viewer &amp; Export
                  </span>
                  <span className="text-[#34D399]">
                    {anonymizeReport ? "Anonymized" : "Unredacted"}
                  </span>
                </div>
                {reportFormat === "xml" ? (
                  <pre className="overflow-x-auto font-mono text-xs text-[#DDD6FE]">
                    {`<netgitReport version="5.2.7" privacyGuard="${anonymizeReport}">
  <host name="${anonymizeReport ? "[HOST-1]" : "WS-SAMPLE-01"}" ip="${
                      anonymizeReport ? "198.51.100.x" : "198.51.100.42"
                    }" />
  <endpointFinding id="EP-14" status="WARN">Firewall Public profile review</endpointFinding>
  <skippedCheck reason="Standard user (asInvoker); elevate on demand" />
</netgitReport>`}
                  </pre>
                ) : reportFormat === "html" ? (
                  <div className="space-y-1.5 font-mono text-xs text-[#F3F4F6]">
                    <div>
                      <strong className="text-[#C084FC]">
                        [HTML Quick-Jump]
                      </strong>{" "}
                      Host:{" "}
                      {anonymizeReport ? "[HOST-1]" : "WS-SAMPLE-01"} · Export
                      ready with clickable jump sections
                    </div>
                    <div className="text-[#8E92A4]">
                      Includes Endpoint Posture Findings + Skipped Check Reasons
                      + Peer Table
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 font-mono text-xs text-[#F3F4F6]">
                    <div>
                      <strong className="text-[#C084FC]">
                        [PDF Executive Report]
                      </strong>{" "}
                      Page 1 Summary · Quick-Jump Bookmarks ·{" "}
                      {anonymizeReport
                        ? "Host & User Paths Scrubbed"
                        : "Raw Host Identifiers"}
                    </div>
                    <div className="text-[#8E92A4]">
                      Printable multi-section digest matching GUI scan results
                    </div>
                  </div>
                )}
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
            <span className="surface-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
              <ShieldAlert className="h-3.5 w-3.5 text-[#A855F7]" />
              Endpoint Security &amp; Inline Reports
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Clear Skipped-Check Reasons &amp; XML / HTML / PDF
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E92A4]">
              Inspect detailed Endpoint Security findings with explicit reasons
              whenever a privilege-gated check is skipped under standard-user
              execution, and review structured{" "}
              <strong className="text-white">XML</strong>,{" "}
              <strong className="text-white">HTML</strong>, or{" "}
              <strong className="text-white">PDF</strong> reports inline before
              exporting.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Transparent skipped-check reasons + optional UAC elevation
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Inline XML, HTML, and PDF report viewing and export
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
                <span>
                  Privacy Guard enabled by default (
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
