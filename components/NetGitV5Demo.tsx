"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import { NetGitLogoSvg } from "@/components/ui/NetGitLogoSvg";

type ProfileId = "it-support" | "network-engineer" | "security-audit";
type FindingStatus = "PASS" | "WARN" | "FAIL";
type ScanState = "running" | "complete" | "cancelled";

interface SampleFinding {
  id: string;
  layer: string;
  title: string;
  detail: string;
  ms: string;
  status: FindingStatus;
  revealAtPct: number;
}

interface ScanStage {
  pct: number;
  layer: string;
  checks: number;
  pass: number;
  warn: number;
  fail: number;
  elapsed: number;
}

interface DemoProfile {
  id: ProfileId;
  label: string;
  totalChecks: number;
  hostBadge: string;
  findings: SampleFinding[];
  stages: ScanStage[];
  aiSummaryTitle: string;
  aiSummaryDetail: string;
  mutedCount: number;
  fixCommand: string;
}

const DEMO_PROFILES: Record<ProfileId, DemoProfile> = {
  "it-support": {
    id: "it-support",
    label: "IT Support",
    totalChecks: 18,
    hostBadge: "HOST-DEMO-WIN11 · Sample Profile",
    stages: [
      { pct: 0, layer: "Initializing Read-Only Probes…", checks: 0, pass: 0, warn: 0, fail: 0, elapsed: 0.0 },
      { pct: 28, layer: "Layer 1–2 · Link Speed & DHCP Lease", checks: 5, pass: 5, warn: 0, fail: 0, elapsed: 0.6 },
      { pct: 61, layer: "Layer 3 · Gateway & Route Reachability", checks: 11, pass: 10, warn: 1, fail: 0, elapsed: 1.3 },
      { pct: 89, layer: "Layer 4–7 · DNS Split Test & Proxy Check", checks: 16, pass: 14, warn: 1, fail: 1, elapsed: 1.9 },
      { pct: 100, layer: "Full 360° Scan Complete", checks: 18, pass: 16, warn: 1, fail: 1, elapsed: 2.3 },
    ],
    findings: [
      {
        id: "it-1",
        layer: "L1/L2",
        title: "Ethernet Adapter & Link Duplex",
        detail: "1000 Mbps Full-Duplex · No APIPA (169.254.x.x)",
        ms: "0.4 ms",
        status: "PASS",
        revealAtPct: 28,
      },
      {
        id: "it-2",
        layer: "L3",
        title: "Default Gateway & DHCP Lease",
        detail: "192.168.10.1 responsive · Lease valid 22h",
        ms: "1.6 ms",
        status: "PASS",
        revealAtPct: 61,
      },
      {
        id: "it-3",
        layer: "L3",
        title: "NTP Clock Skew Tolerance",
        detail: "+4.2s drift vs time.windows.com",
        ms: "18 ms",
        status: "WARN",
        revealAtPct: 61,
      },
      {
        id: "it-4",
        layer: "L4–7",
        title: "DNS vs Raw IP Split Test",
        detail: "Raw TCP 1.1.1.1:443 OK; resolver 10.20.0.53 timed out",
        ms: "2004 ms",
        status: "FAIL",
        revealAtPct: 89,
      },
      {
        id: "it-5",
        layer: "L7",
        title: "Windows Hosts & WinHTTP Proxy",
        detail: "Direct connection active · No stale PAC block",
        ms: "0.9 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiSummaryTitle:
      "Primary Internal DNS Timeout (Raw Internet Connectivity Intact)",
    aiSummaryDetail:
      "Layer 1–3 routing and raw TCP 443 egress succeeded. Browser/app timeouts stem strictly from stale primary DNS 10.20.0.53.",
    mutedCount: 4,
    fixCommand:
      'netsh interface ip set dns name="Ethernet" static 1.1.1.1 && ipconfig /flushdns',
  },
  "network-engineer": {
    id: "network-engineer",
    label: "Network Engineer",
    totalChecks: 25,
    hostBadge: "NET-CORP-LAB · Sample Profile",
    stages: [
      { pct: 0, layer: "Probing Interfaces & VLAN Tagging…", checks: 0, pass: 0, warn: 0, fail: 0, elapsed: 0.0 },
      { pct: 24, layer: "Layer 2 · MAC Randomization & ARP Conflict", checks: 6, pass: 6, warn: 0, fail: 0, elapsed: 0.7 },
      { pct: 56, layer: "Layer 3 · 5-Hop Traceroute & Path-MTU", checks: 14, pass: 12, warn: 1, fail: 1, elapsed: 1.5 },
      { pct: 84, layer: "Layer 3 · Wi-Fi RSSI & Roaming Jitter", checks: 21, pass: 18, warn: 2, fail: 1, elapsed: 2.2 },
      { pct: 100, layer: "Full 360° Scan Complete", checks: 25, pass: 22, warn: 2, fail: 1, elapsed: 2.7 },
    ],
    findings: [
      {
        id: "net-1",
        layer: "L2",
        title: "ARP Duplicate IP & Event 4199",
        detail: "Zero conflicting MAC entries detected on VLAN 40",
        ms: "1.1 ms",
        status: "PASS",
        revealAtPct: 24,
      },
      {
        id: "net-2",
        layer: "L3",
        title: "Path-MTU 1472B DF-Bit Probe",
        detail: "DF packets > 1360B dropped silently on VPN tunnel",
        ms: "26 ms",
        status: "FAIL",
        revealAtPct: 56,
      },
      {
        id: "net-3",
        layer: "L3",
        title: "5-Hop Traceroute Pinpoint",
        detail: "Hop 3 (core-gw-02) added +21 ms queuing variance",
        ms: "24 ms",
        status: "WARN",
        revealAtPct: 56,
      },
      {
        id: "net-4",
        layer: "L2",
        title: "Wi-Fi Signal & Band Telemetry",
        detail: "5 GHz Wi-Fi 6 · RSSI -61 dBm · Link 866 Mbps",
        ms: "2.3 ms",
        status: "PASS",
        revealAtPct: 84,
      },
      {
        id: "net-5",
        layer: "L4",
        title: "Socket Retransmit Baseline",
        detail: "Minor burst on tunnel MSS mismatch (1460B vs 1360B)",
        ms: "9.4 ms",
        status: "WARN",
        revealAtPct: 100,
      },
    ],
    aiSummaryTitle: "VPN Tunnel Path-MTU Blackhole Fragmenting Large TLS Packets",
    aiSummaryDetail:
      "Small ICMP echoes pass, while 1472-byte DF frames fail before Hop 4. Lower interface MTU/MSS to 1360 to stop TLS stalls.",
    mutedCount: 5,
    fixCommand: 'netsh interface ipv4 set subinterface "VPN-Corp" mtu=1360 store=persistent',
  },
  "security-audit": {
    id: "security-audit",
    label: "Security Audit",
    totalChecks: 32,
    hostBadge: "SOC-AUDIT-SAMPLE · Sample Profile",
    stages: [
      { pct: 0, layer: "Enumerating Local Listeners…", checks: 0, pass: 0, warn: 0, fail: 0, elapsed: 0.0 },
      { pct: 25, layer: "Layer 4 · Pure-Python Port Sweep", checks: 8, pass: 7, warn: 1, fail: 0, elapsed: 0.8 },
      { pct: 59, layer: "Layer 6 · TLS 1.3 & Cert Chain Validation", checks: 19, pass: 17, warn: 1, fail: 1, elapsed: 1.7 },
      { pct: 88, layer: "Layer 7 · HSTS, Redirects & DPI Check", checks: 28, pass: 25, warn: 2, fail: 1, elapsed: 2.5 },
      { pct: 100, layer: "Full 360° Scan Complete", checks: 32, pass: 29, warn: 2, fail: 1, elapsed: 3.1 },
    ],
    findings: [
      {
        id: "sec-1",
        layer: "L4",
        title: "Multi-Threaded Port Exposure Sweep",
        detail: "SMB 445 listening on non-domain profile interface",
        ms: "3.2 ms",
        status: "FAIL",
        revealAtPct: 25,
      },
      {
        id: "sec-2",
        layer: "L6",
        title: "TLS 1.3 & Certificate Issuer Check",
        detail: "Valid SHA-256 chain · Corporate proxy DPI not injecting",
        ms: "19 ms",
        status: "PASS",
        revealAtPct: 59,
      },
      {
        id: "sec-3",
        layer: "L7",
        title: "HTTP Redirect & Header Audit",
        detail: "Internal portal lacks Strict-Transport-Security header",
        ms: "14 ms",
        status: "WARN",
        revealAtPct: 88,
      },
      {
        id: "sec-4",
        layer: "L7",
        title: "DNS Security & Hosts Tamper Check",
        detail: "No unauthorized static host entries discovered",
        ms: "1.0 ms",
        status: "PASS",
        revealAtPct: 88,
      },
      {
        id: "sec-5",
        layer: "L4–7",
        title: "Export Anonymization Gate",
        detail: "Default PII, token, webhook & path masking active",
        ms: "0.3 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiSummaryTitle:
      "Port 445 Exposed on Public/Guest Profile + Missing HSTS Header",
    aiSummaryDetail:
      "TLS certificate chain and DPI checks passed cleanly, but SMB TCP/445 is reachable outside the Domain firewall profile.",
    mutedCount: 3,
    fixCommand: "Set-NetConnectionProfile -InterfaceAlias \"Wi-Fi\" -NetworkCategory Private",
  },
};

const PROFILE_ORDER: ProfileId[] = [
  "it-support",
  "network-engineer",
  "security-audit",
];

function StatusBadge({ status }: { status: FindingStatus }) {
  if (status === "PASS") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-500/30">
        <CheckCircle2 className="h-3 w-3" />
        PASS
      </span>
    );
  }
  if (status === "WARN") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-800 ring-1 ring-amber-500/30">
        <AlertTriangle className="h-3 w-3" />
        WARN
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-700 ring-1 ring-rose-500/30">
      <XCircle className="h-3 w-3" />
      FAIL
    </span>
  );
}

export function NetGitV5Demo() {
  const prefersReducedMotion = useReducedMotion();
  const [profileId, setProfileId] = useState<ProfileId>("it-support");
  const [stageIdx, setStageIdx] = useState(0);
  const [scanState, setScanState] = useState<ScanState>("running");
  const [filterMode, setFilterMode] = useState<"all" | "issues">("all");
  const [copiedFix, setCopiedFix] = useState(false);

  const profile = DEMO_PROFILES[profileId];
  const stage = profile.stages[stageIdx] ?? profile.stages[0];

  useEffect(() => {
    if (scanState !== "running") return;

    const tickMs = prefersReducedMotion ? 220 : 520;
    const timer = window.setTimeout(() => {
      if (stageIdx >= profile.stages.length - 1) {
        setScanState("complete");
      } else {
        setStageIdx((prev) => prev + 1);
      }
    }, tickMs);

    return () => window.clearTimeout(timer);
  }, [scanState, stageIdx, profile.stages.length, prefersReducedMotion]);

  const handleSelectProfile = (nextId: ProfileId) => {
    setProfileId(nextId);
    setFilterMode("all");
    setCopiedFix(false);
    setStageIdx(0);
    setScanState("running");
  };

  const handleRunOrRestart = () => {
    setCopiedFix(false);
    setStageIdx(0);
    setScanState("running");
  };

  const handleCancel = () => {
    if (scanState === "running") {
      setScanState("cancelled");
    }
  };

  const handleCopyFix = async () => {
    try {
      await navigator.clipboard.writeText(profile.fixCommand);
    } catch {
      // Visual confirmation fallback when clipboard is restricted inside an iframe
    }
    setCopiedFix(true);
    window.setTimeout(() => setCopiedFix(false), 1800);
  };

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset =
    ringCircumference - (stage.pct / 100) * ringCircumference;

  const visibleFindings = profile.findings.filter((item) => {
    if (scanState === "running" && stage.pct < item.revealAtPct) {
      return false;
    }
    if (filterMode === "issues") {
      return item.status === "WARN" || item.status === "FAIL";
    }
    return true;
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-[#F2F6FC] via-[#F8FAFC] to-[#E9F1FD] p-2.5 text-[#0B1120] sm:p-5">
      {/* White-First 3D Glassmorphism Workstation Frame */}
      <div
        className="mx-auto w-full max-w-5xl rounded-3xl border border-white/95 bg-white/80 p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),inset_0_-1px_0_0_rgba(37,99,235,0.08),0_22px_55px_-14px_rgba(37,99,235,0.16)] backdrop-blur-2xl sm:p-6"
      >
        {/* Top Workstation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <NetGitLogoSvg size={28} animated={!prefersReducedMotion} />
            <span className="font-[family-name:var(--font-outfit)] text-base font-bold tracking-tight text-[#0B1120] sm:text-lg">
              NetGit
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB]">
              v5.0.0 Preview
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
              <Info className="h-3 w-3 shrink-0 text-amber-600" />
              Interactive Sample Simulation
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {scanState === "running" ? (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-xs transition-colors hover:bg-rose-100"
              >
                <XCircle className="h-3.5 w-3.5" />
                <span>Cancel</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRunOrRestart}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1D4ED8]"
              >
                {scanState === "complete" ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay 360° Scan</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Run 360° Scan</span>
                  </>
                )}
              </button>
            )}

            <Link
              href="/"
              target="_top"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] shadow-xs transition-colors hover:border-blue-300 hover:text-[#2563EB]"
            >
              <span>NetGit Home</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Simulation Notice + Profile Selector */}
        <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Scan profile selection"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white bg-[#EEF3FB] p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]"
          >
            {PROFILE_ORDER.map((id) => {
              const item = DEMO_PROFILES[id];
              const selected = profileId === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSelectProfile(id)}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    selected
                      ? "bg-white text-[#2563EB] shadow-[0_4px_12px_rgba(37,99,235,0.16)]"
                      : "text-[#475569] hover:text-[#0B1120]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-[#475569]">
            {profile.hostBadge}
          </span>
        </div>

        {/* Main 2-Column Interactive Workstation */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left Column: Progress Ring + AI Root-Cause Summary */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Circular Progress Ring Card */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-white bg-gradient-to-br from-white via-[#F9FBFF] to-[#EEF4FD] p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_12px_28px_-10px_rgba(37,99,235,0.14)] sm:p-4">
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28">
                  <svg
                    className="h-24 w-24 -rotate-90 sm:h-28 sm:w-28"
                    viewBox="0 0 112 112"
                    aria-hidden="true"
                  >
                    <circle
                      cx="56"
                      cy="56"
                      r={ringRadius}
                      stroke="#E2E8F0"
                      strokeWidth="9"
                      fill="none"
                    />
                    <circle
                      cx="56"
                      cy="56"
                      r={ringRadius}
                      stroke="url(#v5DemoRingGrad)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringDashOffset}
                      className="transition-all duration-300 ease-out"
                    />
                    <defs>
                      <linearGradient
                        id="v5DemoRingGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-xl font-bold tabular-nums text-[#0B1120]">
                      {stage.pct}%
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#475569]">
                      {stage.checks} / {profile.totalChecks}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      {scanState === "cancelled"
                        ? "Simulation Cancelled"
                        : "Active Layer"}
                    </div>
                    <div className="mt-0.5 text-xs font-bold leading-snug text-[#0B1120] sm:text-sm">
                      {scanState === "cancelled"
                        ? `Stopped at ${stage.pct}% (${stage.checks}/${profile.totalChecks} checks)`
                        : stage.layer}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#475569]">
                    <span>Elapsed: {stage.elapsed.toFixed(1)}s</span>
                    <span>·</span>
                    <span>Read-Only</span>
                  </div>
                </div>
              </div>

              {/* Live PASS / WARN / FAIL Counters */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-emerald-700">
                    {stage.pass}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-emerald-700/80">
                    PASS
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-amber-800">
                    {stage.warn}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-amber-800/80">
                    WARN
                  </div>
                </div>
                <div className="rounded-xl border border-rose-200/80 bg-rose-50/80 px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-rose-700">
                    {stage.fail}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-rose-700/80">
                    FAIL
                  </div>
                </div>
              </div>
            </div>

            {/* AI Root-Cause Summary Preview Card */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-blue-200/80 bg-gradient-to-br from-[#EFF6FF] via-white to-[#F4F8FE] p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_12px_28px_-10px_rgba(37,99,235,0.14)] sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#2563EB]">
                  <Bot
                    className={`h-4 w-4 shrink-0 ${
                      prefersReducedMotion ? "" : "animate-pulse"
                    }`}
                  />
                  AI ROOT-CAUSE SUMMARY PREVIEW
                </span>
                <span className="rounded-full bg-blue-600/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB]">
                  {scanState === "complete"
                    ? `${profile.mutedCount} symptoms muted`
                    : scanState === "running"
                    ? "Analyzing…"
                    : "Partial"}
                </span>
              </div>

              {scanState === "running" ? (
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                  Correlating Layer 1–7 telemetry across the{" "}
                  <strong className="text-[#0B1120]">{profile.label}</strong>{" "}
                  profile to isolate root failure causes…
                </p>
              ) : (
                <>
                  <h2 className="mt-2 text-sm font-bold text-[#0B1120]">
                    {profile.aiSummaryTitle}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {profile.aiSummaryDetail}
                  </p>

                  <div className="mt-3 overflow-hidden rounded-xl bg-[#0B1120] p-2.5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <Terminal className="h-3 w-3 text-sky-400" />
                        Suggested CLI Fix (Read-Only Preview)
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyFix}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-semibold text-white hover:bg-blue-500"
                      >
                        {copiedFix ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-300" />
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
                    <pre className="mt-1.5 max-w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-[11px] text-sky-300 sm:break-words">
                      {profile.fixCommand}
                    </pre>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Sample Diagnostic Findings */}
          <div className="min-w-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white bg-gradient-to-br from-white via-[#FAFCFF] to-[#EFF5FD] p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_12px_28px_-10px_rgba(37,99,235,0.12)] sm:p-4 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#2563EB]" />
                  <h2 className="text-sm font-bold text-[#0B1120]">
                    Sample Diagnostic Findings ({profile.label})
                  </h2>
                </div>

                <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setFilterMode("all")}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                      filterMode === "all"
                        ? "bg-[#2563EB] text-white"
                        : "text-[#475569] hover:text-[#0B1120]"
                    }`}
                  >
                    All ({profile.findings.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode("issues")}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                      filterMode === "issues"
                        ? "bg-[#2563EB] text-white"
                        : "text-[#475569] hover:text-[#0B1120]"
                    }`}
                  >
                    Warn / Fail
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {visibleFindings.length === 0 ? (
                  <div className="rounded-xl border border-slate-200/70 bg-white/80 px-4 py-6 text-center font-mono text-xs text-[#475569]">
                    Running simulated probes for {profile.label}…
                  </div>
                ) : (
                  visibleFindings.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-white bg-white/90 px-3.5 py-2.5 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/60 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="shrink-0 rounded-md bg-[#EEF4FD] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2563EB]">
                            {item.layer}
                          </span>
                          <span className="break-words text-xs font-bold text-[#0B1120]">
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-0.5 break-words text-[11px] text-[#475569]">
                          {item.detail}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                        <span className="font-mono text-[11px] tabular-nums text-[#475569]">
                          {item.ms}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Bottom Disclaimer Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 text-[11px] text-[#475569]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1120]">
                <ShieldAlert className="h-3.5 w-3.5 text-[#2563EB]" />
                Sample Simulation Only — Not scanning your live OS or network.
              </span>
              <span className="font-mono text-[10px] text-[#2563EB]">
                NetGit v5.0.0 White 3D Glass Preview
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
