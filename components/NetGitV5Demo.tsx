"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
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
  summary: string;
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
    totalChecks: 23,
    hostBadge: "SIYAZ · Wi-Fi (192.168.29.137)",
    stages: [
      {
        pct: 0,
        layer: "Initializing Read-Only Probes…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 26,
        layer: "IT Support · Link Speed & DHCP Lease",
        checks: 6,
        pass: 6,
        warn: 0,
        fail: 0,
        elapsed: 0.6,
      },
      {
        pct: 57,
        layer: "Networking · Gateway RTT & Clock Sync",
        checks: 13,
        pass: 12,
        warn: 1,
        fail: 0,
        elapsed: 1.3,
      },
      {
        pct: 87,
        layer: "Topology & DNS · Split Test & Hosts Audit",
        checks: 20,
        pass: 18,
        warn: 1,
        fail: 1,
        elapsed: 1.9,
      },
      {
        pct: 100,
        layer: "Full 360° Scan Complete",
        checks: 23,
        pass: 21,
        warn: 1,
        fail: 1,
        elapsed: 2.3,
      },
    ],
    findings: [
      {
        id: "it-1",
        layer: "L1/L2",
        title: "Physical, Adapter & Wi-Fi Link",
        summary: "5 GHz Wi-Fi (-46 dBm) · Zero APIPA fallback",
        detail:
          "Negotiated PHY link at 866 Mbps; zero media disconnects detected in event log.",
        ms: "0.4 ms",
        status: "PASS",
        revealAtPct: 26,
      },
      {
        id: "it-2",
        layer: "L3",
        title: "IP, DHCP & Gateway Reachability",
        summary: "Gateway 192.168.29.1 responding cleanly",
        detail:
          "DHCP lease active for 22h; ARP neighbor table matches gateway MAC cleanly.",
        ms: "3.8 ms",
        status: "PASS",
        revealAtPct: 57,
      },
      {
        id: "it-3",
        layer: "L3",
        title: "Windows Services & NTP Time Skew",
        summary: "+4.2s clock drift vs time.windows.com",
        detail:
          "Minor drift can affect Kerberos or short-lived OAuth assertions if left unchecked.",
        ms: "18 ms",
        status: "WARN",
        revealAtPct: 57,
      },
      {
        id: "it-4",
        layer: "L4–7",
        title: "DNS vs Raw TCP Split Test",
        summary: "Raw TCP 1.1.1.1:443 OK; resolver 10.20.0.53 timed out",
        detail:
          "External IP routing works; corporate fallback DNS resolver failed UDP/53 query.",
        ms: "2004 ms",
        status: "FAIL",
        revealAtPct: 87,
      },
      {
        id: "it-5",
        layer: "L7",
        title: "Windows Hosts & WinHTTP Proxy",
        summary: "Direct egress active · Clean hosts file",
        detail:
          "Verified zero hijacked hosts entries or broken localhost proxy overrides.",
        ms: "0.9 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiSummaryTitle:
      "Primary Internal DNS Timeout (Raw Internet Connectivity Intact)",
    aiSummaryDetail:
      "Layers 1–3 routing and raw TCP/443 egress succeeded. App timeouts originate strictly from primary DNS 10.20.0.53.",
    mutedCount: 4,
    fixCommand:
      'netsh interface ip set dns name="Wi-Fi" static 1.1.1.1 && ipconfig /flushdns',
  },
  "network-engineer": {
    id: "network-engineer",
    label: "Network Engineer",
    totalChecks: 25,
    hostBadge: "NET-VLAN29 · MTU 1500 Sample",
    stages: [
      {
        pct: 0,
        layer: "Probing Interfaces & VLAN Tagging…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 24,
        layer: "Topology · MAC Conflict & ARP Trace",
        checks: 6,
        pass: 6,
        warn: 0,
        fail: 0,
        elapsed: 0.7,
      },
      {
        pct: 56,
        layer: "Networking · 4-Hop Trace & Path-MTU",
        checks: 14,
        pass: 12,
        warn: 1,
        fail: 1,
        elapsed: 1.5,
      },
      {
        pct: 84,
        layer: "Watch Baseline · RTT & Jitter Burst",
        checks: 21,
        pass: 18,
        warn: 2,
        fail: 1,
        elapsed: 2.2,
      },
      {
        pct: 100,
        layer: "Full 360° Scan Complete",
        checks: 25,
        pass: 22,
        warn: 2,
        fail: 1,
        elapsed: 2.7,
      },
    ],
    findings: [
      {
        id: "net-1",
        layer: "L2",
        title: "VLAN & ARP Duplicate IP Check",
        summary: "6 ARP neighbors verified on VLAN 29 · 0 conflicts",
        detail:
          "Default gateway F4:••:••:••:88:01 stable across repeated gratuitous ARP polls.",
        ms: "1.1 ms",
        status: "PASS",
        revealAtPct: 24,
      },
      {
        id: "net-2",
        layer: "L3",
        title: "Path-MTU 1472B DF-Bit Probe",
        summary: "DF frames > 1360B dropped silently across VPN tunnel",
        detail:
          "ICMP Fragmentation Needed filtered upstream, causing stalled TLS handshakes.",
        ms: "26 ms",
        status: "FAIL",
        revealAtPct: 56,
      },
      {
        id: "net-3",
        layer: "L3",
        title: "4-Hop Traceroute Latency Check",
        summary: "Hop 3 (core-gw-02) shows +18.4 ms transient queue spike",
        detail:
          "Baseline 11.4 ms RTT; transient spike correlates with evening backup window.",
        ms: "18.4 ms",
        status: "WARN",
        revealAtPct: 56,
      },
      {
        id: "net-4",
        layer: "L2",
        title: "Wi-Fi 5 GHz Signal & Band Check",
        summary: "Channel 36 · -46 dBm · 0 roaming drops",
        detail:
          "Strong signal headroom above noise floor (-94 dBm); zero channel contention.",
        ms: "2.3 ms",
        status: "PASS",
        revealAtPct: 84,
      },
      {
        id: "net-5",
        layer: "L4",
        title: "Socket Retransmit & Jitter Baseline",
        summary: "28.6 ms transient jitter on large MSS frames",
        detail:
          "Clamp interface MTU to 1360 to eliminate repetitive TCP retransmissions.",
        ms: "9.4 ms",
        status: "WARN",
        revealAtPct: 100,
      },
    ],
    aiSummaryTitle:
      "VPN Tunnel Path-MTU Blackhole Fragmenting Large TLS Frames",
    aiSummaryDetail:
      "Small ICMP pings succeed, while 1472-byte DF frames fail silently before Hop 4. Lower tunnel MTU/MSS to 1360.",
    mutedCount: 5,
    fixCommand:
      'netsh interface ipv4 set subinterface "VPN-Corp" mtu=1360 store=persistent',
  },
  "security-audit": {
    id: "security-audit",
    label: "Security Audit",
    totalChecks: 32,
    hostBadge: "SOC-AUDIT-SAMPLE · Hardening Profile",
    stages: [
      {
        pct: 0,
        layer: "Validating smb_host & rdp_host Targets…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 25,
        layer: "Security · Port & LAN Sweep",
        checks: 8,
        pass: 7,
        warn: 1,
        fail: 0,
        elapsed: 0.8,
      },
      {
        pct: 59,
        layer: "TLS 1.3 & Certificate Chain Validation",
        checks: 19,
        pass: 17,
        warn: 1,
        fail: 1,
        elapsed: 1.7,
      },
      {
        pct: 88,
        layer: "HTTP/DNS Security & Anonymizer Gate",
        checks: 28,
        pass: 25,
        warn: 2,
        fail: 1,
        elapsed: 2.5,
      },
      {
        pct: 100,
        layer: "Full 360° Scan Complete",
        checks: 32,
        pass: 29,
        warn: 2,
        fail: 1,
        elapsed: 3.1,
      },
    ],
    findings: [
      {
        id: "sec-1",
        layer: "L4",
        title: "Built-in Port & LAN Exposure Sweep",
        summary: "SMB TCP/445 reachable outside Domain firewall profile",
        detail:
          "Switch active connection category to Private or restrict SMB listener binding.",
        ms: "3.2 ms",
        status: "FAIL",
        revealAtPct: 25,
      },
      {
        id: "sec-2",
        layer: "L6",
        title: "TLS 1.3 & Corporate DPI Inspection",
        summary: "Valid SHA-256 chain · No unauthorized MITM cert",
        detail:
          "Verified strict TLS 1.3 handshake to public GitHub API & Cloudflare endpoints.",
        ms: "19 ms",
        status: "PASS",
        revealAtPct: 59,
      },
      {
        id: "sec-3",
        layer: "L7",
        title: "HTTP Security Header & Redirect Audit",
        summary: "Internal intranet portal omits HSTS header",
        detail:
          "Add Strict-Transport-Security with max-age >= 31536000 on internal reverse proxy.",
        ms: "14 ms",
        status: "WARN",
        revealAtPct: 88,
      },
      {
        id: "sec-4",
        layer: "L7",
        title: "DNS Security & Hosts Tamper Audit",
        summary: "Zero suspicious hosts redirects found",
        detail:
          "All local OS resolver overrides match baseline defaults cleanly.",
        ms: "1.0 ms",
        status: "PASS",
        revealAtPct: 88,
      },
      {
        id: "sec-5",
        layer: "L4–7",
        title: "Export Anonymization & Redaction Gate",
        summary: "Host, user, tokens, webhooks & IPs scrubbed by default",
        detail:
          "Confirmed exports replace hostnames and tokens unless --no-anonymize is set.",
        ms: "0.3 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiSummaryTitle:
      "Port 445 Exposed on Non-Domain Profile + Missing HSTS Header",
    aiSummaryDetail:
      "TLS 1.3 & DPI checks passed, but SMB 445 is listening on a permissive subnet profile.",
    mutedCount: 3,
    fixCommand:
      'Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private',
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
      <span className="pill-pass inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold">
        <CheckCircle2 className="h-3 w-3" />
        PASS
      </span>
    );
  }
  if (status === "WARN") {
    return (
      <span className="pill-warn inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold">
        <AlertTriangle className="h-3 w-3" />
        WARN
      </span>
    );
  }
  return (
    <span className="pill-fail inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold">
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
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedFix, setCopiedFix] = useState(false);

  // Interactive cursor-tracking + blinking Violet Bot state
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const botRef = useRef<HTMLButtonElement | null>(null);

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

  useEffect(() => {
    if (prefersReducedMotion) return;

    const onMouseMove = (e: MouseEvent) => {
      const el = botRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width) return;
      const dx = Math.max(
        -1,
        Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / 180)
      );
      const dy = Math.max(
        -1,
        Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 180)
      );
      setPupilOffset({ x: dx * 2.5, y: dy * 2.5 });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let blinkTimeout: number | undefined;
    const timer = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 145);
    }, 3400);

    return () => {
      window.clearInterval(timer);
      if (blinkTimeout !== undefined) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  const handleSelectProfile = (nextId: ProfileId) => {
    setProfileId(nextId);
    setFilterMode("all");
    setExpandedId(null);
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

  const triggerManualBlink = () => {
    setIsBlinking(true);
    window.setTimeout(() => setIsBlinking(false), 150);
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
    <div className="min-h-screen overflow-x-hidden bg-[#141519] p-2.5 text-[#F3F4F6] sm:p-5">
      {/* Matte Charcoal & Electric Violet Skeuomorphic Workstation Frame */}
      <div className="skeuo-card mx-auto w-full max-w-5xl rounded-3xl p-3.5 sm:p-6">
        {/* Top Workstation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="skeuo-well inline-flex h-8 w-8 items-center justify-center rounded-xl p-1">
              <NetGitLogoSvg size={22} animated={!prefersReducedMotion} />
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-base font-bold tracking-tight text-white sm:text-lg">
              NetGit
            </span>
            <span className="pill-violet rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
              v5.2.1 Preview
            </span>
            <span className="pill-warn inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium">
              <Info className="h-3 w-3 shrink-0" />
              Interactive Sample Simulation
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {scanState === "running" ? (
              <button
                type="button"
                onClick={handleCancel}
                className="btn-skeuo cursor-pointer rounded-full border-[#FB7185]/40 px-3.5 py-1.5 text-xs font-semibold text-[#FB7185]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <XCircle className="h-3.5 w-3.5" />
                  Cancel
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRunOrRestart}
                className="btn-violet cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold text-white"
              >
                <span className="inline-flex items-center gap-1.5">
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
                </span>
              </button>
            )}

            <Link
              href="/"
              target="_top"
              className="btn-skeuo inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#C084FC]"
            >
              <span>NetGit Home</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Profile Selector Strip */}
        <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Scan profile selection"
            className="skeuo-well inline-flex flex-wrap gap-1.5 rounded-2xl p-1"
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
                      ? "btn-violet text-white"
                      : "text-[#8E92A4] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-[#8E92A4]">
            {profile.hostBadge}
          </span>
        </div>

        {/* Main 2-Column Interactive Workstation */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left Column: Violet Progress Ring + AI Root-Cause Summary */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Circular Progress Ring Card */}
            <div className="skeuo-card min-w-0 overflow-hidden rounded-2xl p-3.5 sm:p-4">
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
                <div className="skeuo-well relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full sm:h-28 sm:w-28">
                  <svg
                    className="h-24 w-24 -rotate-90 sm:h-28 sm:w-28"
                    viewBox="0 0 112 112"
                    aria-hidden="true"
                  >
                    <circle
                      cx="56"
                      cy="56"
                      r={ringRadius}
                      stroke="#242731"
                      strokeWidth="9"
                      fill="none"
                    />
                    <circle
                      cx="56"
                      cy="56"
                      r={ringRadius}
                      stroke="url(#v5DemoVioletRing)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringDashOffset}
                      style={{
                        filter: "drop-shadow(0 0 6px rgba(168,85,247,0.72))",
                      }}
                      className="transition-all duration-300 ease-out"
                    />
                    <defs>
                      <linearGradient
                        id="v5DemoVioletRing"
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
                    <span className="font-mono text-xl font-bold tabular-nums text-white">
                      {stage.pct}%
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#8E92A4]">
                      {stage.checks} / {profile.totalChecks}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
                      {scanState === "cancelled"
                        ? "Simulation Cancelled"
                        : "Active Layer"}
                    </div>
                    <div className="mt-0.5 text-xs font-bold leading-snug text-white sm:text-sm">
                      {scanState === "cancelled"
                        ? `Stopped at ${stage.pct}% (${stage.checks}/${profile.totalChecks} checks)`
                        : stage.layer}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-[#8E92A4] sm:justify-start">
                    <span>Elapsed: {stage.elapsed.toFixed(1)}s</span>
                    <span>·</span>
                    <span>Read-Only</span>
                  </div>
                </div>
              </div>

              {/* Live PASS / WARN / FAIL Counters */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="skeuo-well pill-pass rounded-xl px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-[#34D399]">
                    {stage.pass}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-[#34D399]/80">
                    PASS
                  </div>
                </div>
                <div className="skeuo-well pill-warn rounded-xl px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-[#FBBF24]">
                    {stage.warn}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-[#FBBF24]/80">
                    WARN
                  </div>
                </div>
                <div className="skeuo-well pill-fail rounded-xl px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-[#FB7185]">
                    {stage.fail}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-[#FB7185]/80">
                    FAIL
                  </div>
                </div>
              </div>
            </div>

            {/* AI Root-Cause Summary Preview + Cursor-Tracking Blinking Violet Bot */}
            <div className="skeuo-card min-w-0 overflow-hidden rounded-2xl border-[#9333EA]/30 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    ref={botRef}
                    type="button"
                    onClick={triggerManualBlink}
                    title="Click to blink NetGit Violet Bot"
                    aria-label="NetGit AI Violet Bot"
                    className={`skeuo-well inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl ${
                      prefersReducedMotion ? "" : "bot-float"
                    }`}
                  >
                    <svg
                      width="34"
                      height="34"
                      viewBox="0 0 64 64"
                      fill="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="32"
                        y1="8"
                        x2="32"
                        y2="16"
                        stroke="#A855F7"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="32" cy="6.5" r="3.5" fill="#C084FC" />
                      <rect
                        x="13"
                        y="16"
                        width="38"
                        height="32"
                        rx="11"
                        fill="#23252E"
                        stroke="#9333EA"
                        strokeWidth="2"
                      />
                      <rect
                        x="18"
                        y="22"
                        width="28"
                        height="17"
                        rx="6"
                        fill="#111216"
                      />
                      {isBlinking ? (
                        <>
                          <line
                            x1="23"
                            y1="30.5"
                            x2="28.5"
                            y2="30.5"
                            stroke="#C084FC"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <line
                            x1="35.5"
                            y1="30.5"
                            x2="41"
                            y2="30.5"
                            stroke="#C084FC"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </>
                      ) : (
                        <>
                          <circle cx="25.5" cy="30.5" r="4" fill="#F5F3FF" />
                          <circle
                            cx={25.5 + pupilOffset.x}
                            cy={30.5 + pupilOffset.y}
                            r="2"
                            fill="#7C3AED"
                          />
                          <circle cx="38.5" cy="30.5" r="4" fill="#F5F3FF" />
                          <circle
                            cx={38.5 + pupilOffset.x}
                            cy={30.5 + pupilOffset.y}
                            r="2"
                            fill="#7C3AED"
                          />
                        </>
                      )}
                      <path
                        d="M27 36.5 Q32 39.5 37 36.5"
                        stroke="#C084FC"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </button>
                  <span className="font-mono text-[11px] font-bold text-[#C084FC]">
                    AI ROOT-CAUSE SUMMARY PREVIEW
                  </span>
                </div>
                <span className="pill-violet rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold">
                  {scanState === "complete"
                    ? `${profile.mutedCount} symptoms muted`
                    : scanState === "running"
                    ? "Analyzing…"
                    : "Partial"}
                </span>
              </div>

              {scanState === "running" ? (
                <p className="mt-3 text-xs leading-relaxed text-[#8E92A4]">
                  Correlating Layer 1–7 telemetry across the{" "}
                  <strong className="text-white">{profile.label}</strong>{" "}
                  profile to isolate root failure causes…
                </p>
              ) : (
                <>
                  <h2 className="mt-2.5 text-sm font-bold text-white">
                    {profile.aiSummaryTitle}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#8E92A4]">
                    {profile.aiSummaryDetail}
                  </p>

                  <div className="skeuo-well mt-3 overflow-hidden rounded-xl p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8E92A4]">
                        <Terminal className="h-3 w-3 text-[#A855F7]" />
                        Suggested CLI Fix (Read-Only Preview)
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyFix}
                        className="btn-violet inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                      >
                        {copiedFix ? (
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
                    <pre className="mt-1.5 max-w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-[11px] text-[#DDD6FE] sm:break-words">
                      {profile.fixCommand}
                    </pre>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Sample Diagnostic Findings (Expandable Skeuomorphic Cards) */}
          <div className="skeuo-card min-w-0 flex flex-col justify-between overflow-hidden rounded-2xl p-3.5 sm:p-4 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#A855F7]" />
                  <h2 className="text-sm font-bold text-white">
                    Sample Diagnostic Findings ({profile.label})
                  </h2>
                </div>

                <div className="skeuo-well inline-flex rounded-full p-0.5">
                  <button
                    type="button"
                    onClick={() => setFilterMode("all")}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                      filterMode === "all"
                        ? "btn-violet text-white"
                        : "text-[#8E92A4] hover:text-white"
                    }`}
                  >
                    All ({profile.findings.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode("issues")}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                      filterMode === "issues"
                        ? "btn-violet text-white"
                        : "text-[#8E92A4] hover:text-white"
                    }`}
                  >
                    Warn / Fail
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {visibleFindings.length === 0 ? (
                  <div className="skeuo-well rounded-xl px-4 py-6 text-center font-mono text-xs text-[#8E92A4]">
                    Running simulated probes for {profile.label}…
                  </div>
                ) : (
                  visibleFindings.map((item) => {
                    const isOpen = expandedId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="skeuo-well overflow-hidden rounded-xl"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isOpen ? null : item.id)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer flex-col justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="pill-violet shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold">
                                {item.layer}
                              </span>
                              <span className="break-words text-xs font-bold text-white">
                                {item.title}
                              </span>
                            </div>
                            <p className="mt-0.5 break-words text-[11px] text-[#8E92A4]">
                              {item.summary}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                            <span className="font-mono text-[11px] tabular-nums text-[#8E92A4]">
                              {item.ms}
                            </span>
                            <StatusBadge status={item.status} />
                            {isOpen ? (
                              <ChevronUp className="h-3.5 w-3.5 text-[#8E92A4]" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 text-[#8E92A4]" />
                            )}
                          </div>
                        </button>
                        {isOpen && (
                          <div className="border-t border-white/5 bg-[#0D0E12]/70 px-3.5 py-2.5 text-xs text-[#F3F4F6]">
                            {item.detail}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Bottom Disclaimer Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#8E92A4]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F3F4F6]">
                <ShieldAlert className="h-3.5 w-3.5 text-[#A855F7]" />
                Sample Simulation Only — Not scanning your live OS or network.
              </span>
              <span className="font-mono text-[10px] text-[#C084FC]">
                NetGit v5.2.1 Charcoal &amp; Violet Preview
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
