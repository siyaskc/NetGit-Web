"use client";

import React, { useEffect, useState } from "react";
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

type ProfileId = "it-support" | "network-engineer" | "topology" | "security-audit";
type FindingStatus = "PASS" | "WARN" | "FAIL";
type ScanState = "running" | "complete" | "cancelled";

interface SampleFinding {
  id: string;
  layer: string;
  deviceTag?: string;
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
  aiEn: string;
  aiMl: string;
  ticketSummary: string;
  mutedCount: number;
  fixCommand: string;
}

const DEMO_PROFILES: Record<ProfileId, DemoProfile> = {
  "it-support": {
    id: "it-support",
    label: "IT Support",
    totalChecks: 23,
    hostBadge: "WS-SAMPLE-01 · Wi-Fi · 198.51.100.42 → GW 198.51.100.1",
    stages: [
      {
        pct: 0,
        layer: "Fast Host Discovery (<10ms)…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 30,
        layer: "IT Support · Adapter, Gateway & DHCP (3 modules)",
        checks: 7,
        pass: 7,
        warn: 0,
        fail: 0,
        elapsed: 0.6,
      },
      {
        pct: 57,
        layer: "Networking · Path-MTU & Hop Trace (3 modules)",
        checks: 13,
        pass: 12,
        warn: 1,
        fail: 0,
        elapsed: 1.2,
      },
      {
        pct: 78,
        layer: "Topology · netdiscover / Get-NetNeighbor (2 modules)",
        checks: 18,
        pass: 17,
        warn: 1,
        fail: 0,
        elapsed: 1.8,
      },
      {
        pct: 100,
        layer: "All 4 Categories (11 Modules / 23 Core Checks) Complete",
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
        deviceTag: "This Device",
        title: "Fast Startup Host, Adapter & Gateway Seed",
        summary: "WS-SAMPLE-01 · Wi-Fi (-46 dBm) · GW 198.51.100.1 OK",
        detail:
          "Hostname, active adapter, IP, gateway, and primary DNS resolved instantaneously under asInvoker standard user launch.",
        ms: "0.4 ms",
        status: "PASS",
        revealAtPct: 30,
      },
      {
        id: "it-2",
        layer: "L3",
        title: "DHCP Lease & Default Gateway Reachability",
        summary: "Active 22h lease · 0% ARP neighbor conflicts",
        detail:
          "Standard-user read-only probe verified gateway responsiveness across ICMP and ARP neighbor entries.",
        ms: "3.8 ms",
        status: "PASS",
        revealAtPct: 57,
      },
      {
        id: "it-3",
        layer: "L4–7",
        title: "DNS vs Raw TCP Split Test",
        summary: "Raw TCP 1.1.1.1:443 OK; resolver 10.10.20.53 timed out",
        detail:
          "Outbound routing works; failures originate strictly from configured DNS server UDP/53 timeout.",
        ms: "2004 ms",
        status: "FAIL",
        revealAtPct: 78,
      },
      {
        id: "it-4",
        layer: "L7",
        title: "Windows Hosts & Loopback Proxy Check",
        summary: "Direct egress active · Zero unexpected loopback proxies",
        detail:
          "Prepared IT Support ticket summary automatically redacts internal IP ranges via Privacy Guard.",
        ms: "0.9 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiEn: "WS-SAMPLE-01 has healthy Layer 1–3 routing (6 peers mapped); failures isolate cleanly to primary DNS 10.10.20.53.",
    aiMl: "WS-SAMPLE-01 ലെയർ 1–3 കണക്ഷൻ ശരിയാണ് (6 പീയറുകൾ); പ്രാഥമിക DNS 10.10.20.53 ടൈംഔട്ട് മാത്രം കണ്ടെത്തി.",
    ticketSummary:
      "[Ticket] Host:[HOST-1] IP:[INTERNAL_IP_1] Peers:6 DNS:[DNS_IP_1] UDP/53 Timeout (TCP 1.1.1.1:443 OK)",
    mutedCount: 4,
    fixCommand:
      'netsh interface ip set dns name="Wi-Fi" static 1.1.1.1 && ipconfig /flushdns',
  },
  "network-engineer": {
    id: "network-engineer",
    label: "Networking",
    totalChecks: 23,
    hostBadge: "Nmap, Wireshark/TShark & Watch Telemetry · Windows / Linux",
    stages: [
      {
        pct: 0,
        layer: "Initializing Interfaces & MTU Probe…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 35,
        layer: "Networking · Path-MTU 1472B & Hop Trace",
        checks: 8,
        pass: 7,
        warn: 0,
        fail: 1,
        elapsed: 0.9,
      },
      {
        pct: 70,
        layer: "Watch Board · 94.8 Mbps & Jitter Monitor",
        checks: 16,
        pass: 14,
        warn: 1,
        fail: 1,
        elapsed: 1.7,
      },
      {
        pct: 100,
        layer: "Full 23-Check Scan & Tool Readiness Complete",
        checks: 23,
        pass: 20,
        warn: 2,
        fail: 1,
        elapsed: 2.5,
      },
    ],
    findings: [
      {
        id: "net-1",
        layer: "L3",
        title: "Path-MTU 1472B Fragmentation Probe",
        summary: "DF frames > 1360B dropped cleanly before VPN tunnel",
        detail:
          "Lower tunnel interface MTU/MSS to 1360 to prevent stalled TLS handshakes.",
        ms: "26 ms",
        status: "FAIL",
        revealAtPct: 35,
      },
      {
        id: "net-2",
        layer: "WATCH",
        title: "Watch Board Live Throughput & Link Speed",
        summary: "94.8 Mbps Down / 41.2 Mbps Up · 2.1 ms avg jitter",
        detail:
          "1G PHY link verified across continuous Watch probes alongside Nmap & TShark capture launch integration.",
        ms: "2.3 ms",
        status: "PASS",
        revealAtPct: 70,
      },
      {
        id: "net-3",
        layer: "TOOLS",
        title: "Built-in Nmap & Wireshark / TShark Integration",
        summary: "Windows + Linux (localhost browser GUI) feature parity",
        detail:
          "Standard-user basic checks work immediately; raw packet capture offers optional UAC / sudo elevation on demand.",
        ms: "1.4 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiEn: "Path-MTU blackhole detected above 1360 bytes on tunnel path; built-in TShark/Nmap ready with on-demand elevation.",
    aiMl: "ടണൽ പാതയിൽ 1360 ബൈറ്റിന് മുകളിൽ Path-MTU പ്രശ്നം; TShark / Nmap ടൂളുകൾ തയ്യാറാണ്.",
    ticketSummary:
      "[Ticket] MTU blackhole >1360B on [TUNNEL-IF] · Watch 94.8/41.2 Mbps OK · Elevate UAC if PCAP needed",
    mutedCount: 3,
    fixCommand:
      'netsh interface ipv4 set subinterface "VPN-Corp" mtu=1360 store=persistent',
  },
  topology: {
    id: "topology",
    label: "Topology",
    totalChecks: 23,
    hostBadge: "netdiscover -> ip neigh (Linux) · Get-NetNeighbor (Win)",
    stages: [
      {
        pct: 0,
        layer: "Scanning Subnet Neighbors…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 48,
        layer: "Running netdiscover & Reverse DNS Resolution",
        checks: 11,
        pass: 11,
        warn: 0,
        fail: 0,
        elapsed: 1.0,
      },
      {
        pct: 100,
        layer: "6 Resolved Peers Mapped · This Device Highlighted",
        checks: 23,
        pass: 22,
        warn: 1,
        fail: 0,
        elapsed: 2.1,
      },
    ],
    findings: [
      {
        id: "top-1",
        layer: "SELF",
        deviceTag: "This Device",
        title: "WS-SAMPLE-01 (198.51.100.42)",
        summary: "Local workstation highlighted in topology map & peer table",
        detail:
          "Explicitly marked as This Device alongside active NIC MAC, VLAN, and default gateway links.",
        ms: "0.3 ms",
        status: "PASS",
        revealAtPct: 48,
      },
      {
        id: "top-2",
        layer: "PEER",
        title: "edge-gw.local (198.51.100.1) & core-sw01.local (.2)",
        summary: "Linux: netdiscover (fallback ip neigh) · Win: Get-NetNeighbor",
        detail:
          "Automatic hostname resolution maps switches, APs, servers, and edge gateways cleanly.",
        ms: "4.1 ms",
        status: "PASS",
        revealAtPct: 100,
      },
      {
        id: "top-3",
        layer: "PEER",
        title: "filesrv.local (198.51.100.20) & ap-floor2.local (.4)",
        summary: "6 subnet neighbors resolved · 0 IP conflicts",
        detail:
          "Privacy Guard automatically masks peer hostnames and IPs before exporting topology reports.",
        ms: "6.4 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiEn: "6 subnet peers resolved via netdiscover / Get-NetNeighbor; WS-SAMPLE-01 is marked as This Device with zero IP conflicts.",
    aiMl: "netdiscover / Get-NetNeighbor വഴി 6 ഉപകരണങ്ങൾ കണ്ടെത്തി; WS-SAMPLE-01 'This Device' ആയി അടയാളപ്പെടുത്തി.",
    ticketSummary:
      "[Topology] 6 peers mapped via netdiscover/Get-NetNeighbor · Gateway [GW_IP] reachable · 0 ARP conflicts",
    mutedCount: 2,
    fixCommand: "arp -a && ip neigh show",
  },
  "security-audit": {
    id: "security-audit",
    label: "Security & XML",
    totalChecks: 23,
    hostBadge: "asInvoker Standard Posture + On-Demand UAC · XML / HTML / PDF",
    stages: [
      {
        pct: 0,
        layer: "Running Standard-User Endpoint Posture Suite…",
        checks: 0,
        pass: 0,
        warn: 0,
        fail: 0,
        elapsed: 0.0,
      },
      {
        pct: 52,
        layer: "EndpointCheck Posture + Skipped-Check Reason Capture",
        checks: 12,
        pass: 10,
        warn: 2,
        fail: 0,
        elapsed: 1.1,
      },
      {
        pct: 100,
        layer: "Endpoint Posture & Inline XML / HTML / PDF Complete",
        checks: 23,
        pass: 20,
        warn: 2,
        fail: 1,
        elapsed: 2.2,
      },
    ],
    findings: [
      {
        id: "sec-1",
        layer: "UAC",
        deviceTag: "Skipped Reason",
        title: "BitLocker Protector & LSA Raw Audit (Privilege Gated)",
        summary: "Skipped under standard user (asInvoker) — Elevate on demand",
        detail:
          "NetGit reports exact skipped-check reasons under standard-user execution instead of forcing an admin prompt at startup.",
        ms: "0.2 ms",
        status: "WARN",
        revealAtPct: 52,
      },
      {
        id: "sec-2",
        layer: "L4",
        title: "SMB TCP/445 Exposed on Non-Domain Profile",
        summary: "Firewall review flagged inbound SMB profile mismatch",
        detail:
          "Switch active connection category to Private or restrict SMB listener binding.",
        ms: "3.2 ms",
        status: "FAIL",
        revealAtPct: 52,
      },
      {
        id: "sec-3",
        layer: "XML/PDF",
        title: "Inline XML / HTML / PDF Report & Privacy Guard",
        summary:
          "Structured XML, interactive HTML & PDF anonymized by default",
        detail:
          "Inspect full report markup inline and export safely without leaking internal IPs (--no-anonymize to opt out).",
        ms: "0.3 ms",
        status: "PASS",
        revealAtPct: 100,
      },
    ],
    aiEn: "Standard-user security scan flagged 1 SMB firewall issue and clearly logged skipped UAC checks; inline XML/HTML/PDF export ready.",
    aiMl: "സ്റ്റാൻഡേർഡ്-യൂസർ സുരക്ഷാ പരിശോധനയിൽ 1 SMB മുന്നറിയിപ്പ് കണ്ടെത്തി; UAC ആവശ്യമായവ വ്യക്തമായി രേഖപ്പെടുത്തി. XML/HTML/PDF തയ്യാർ.",
    ticketSummary:
      "[Security] SMB/445 exposed on non-domain profile · Privilege checks logged as skipped (asInvoker) · Privacy Guard ON",
    mutedCount: 3,
    fixCommand:
      'Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private',
  },
};

const PROFILE_ORDER: ProfileId[] = [
  "it-support",
  "network-engineer",
  "topology",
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
  const [railScale, setRailScale] = useState<"sm" | "md" | "lg">("md");
  const [aiLang, setAiLang] = useState<"en" | "ml">("en");
  const [aiPromptMode, setAiPromptMode] = useState<"summary" | "ticket">(
    "summary"
  );
  const [confirmRefresh, setConfirmRefresh] = useState(false);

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
    setExpandedId(null);
    setCopiedFix(false);
    setConfirmRefresh(false);
    setStageIdx(0);
    setScanState("running");
  };

  const handleRefreshFromStart = () => {
    if (!confirmRefresh) {
      setConfirmRefresh(true);
      return;
    }
    setConfirmRefresh(false);
    setCopiedFix(false);
    setExpandedId(null);
    setStageIdx(0);
    setScanState("running");
  };

  const handleCancel = () => {
    if (scanState === "running") {
      setScanState("cancelled");
    }
  };

  const outputToCopy =
    aiPromptMode === "ticket" ? profile.ticketSummary : profile.fixCommand;

  const handleCopyFix = async () => {
    try {
      await navigator.clipboard.writeText(outputToCopy);
    } catch {
      // Visual confirmation fallback inside sandboxed frames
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

  const findingTextSize =
    railScale === "sm"
      ? "text-[11px]"
      : railScale === "lg"
      ? "text-sm"
      : "text-xs";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#141519] p-2.5 text-[#F3F4F6] sm:p-5">
      <div className="surface-card mx-auto w-full max-w-5xl rounded-3xl p-3.5 sm:p-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="surface-well inline-flex h-8 w-8 items-center justify-center rounded-xl p-1">
              <NetGitLogoSvg size={22} animated={!prefersReducedMotion} />
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-base font-bold tracking-tight text-white sm:text-lg">
              NetGit
            </span>
            <span className="pill-accent rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
              v5.2.7 Simulation
            </span>
            <span className="pill-warn inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium">
              <Info className="h-3 w-3 shrink-0" />
              asInvoker Standard Mode
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Preview Text Size Controls */}
            <div
              className="surface-well inline-flex items-center rounded-full p-0.5"
              role="group"
              aria-label="Preview text scale"
            >
              <button
                type="button"
                onClick={() =>
                  setRailScale((prev) => (prev === "lg" ? "md" : "sm"))
                }
                aria-label="Decrease UI text scale"
                className="cursor-pointer rounded-full px-2 py-1 font-mono text-[11px] font-semibold text-[#8E92A4] hover:text-white"
              >
                A−
              </button>
              <button
                type="button"
                onClick={() =>
                  setRailScale((prev) => (prev === "sm" ? "md" : "lg"))
                }
                aria-label="Increase UI text scale"
                className="cursor-pointer rounded-full px-2 py-1 font-mono text-[11px] font-semibold text-[#C084FC] hover:text-white"
              >
                A+
              </button>
            </div>

            {scanState === "running" ? (
              <button
                type="button"
                onClick={handleCancel}
                className="btn-surface cursor-pointer rounded-full border-[#FB7185]/40 px-3.5 py-1.5 text-xs font-semibold text-[#FB7185]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <XCircle className="h-3.5 w-3.5" />
                  Cancel
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRefreshFromStart}
                className="btn-accent cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold text-white"
              >
                <span className="inline-flex items-center gap-1.5">
                  {confirmRefresh ? (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Confirm Refresh from Start?</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Refresh from the start</span>
                    </>
                  )}
                </span>
              </button>
            )}

            <Link
              href="/"
              target="_top"
              className="btn-surface inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#C084FC]"
            >
              <span>NetGit Home</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* All 4 Scan Categories Visible on Startup */}
        <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Scan categories"
            className="surface-well inline-flex flex-wrap gap-1.5 rounded-2xl p-1"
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
                      ? "btn-accent text-white"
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

        {/* Workstation Content */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left Column: Progress Ring + Bilingual EN / മലയാളം AI Assistant */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="surface-card min-w-0 overflow-hidden rounded-2xl p-3.5 sm:p-4">
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
                <div className="surface-well relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full sm:h-28 sm:w-28">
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
                      stroke="url(#v527Ring)"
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
                        id="v527Ring"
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
                        : "11 Modules · Active Layer"}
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
                    <span>Privacy Guard ON</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="surface-well pill-pass rounded-xl px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-[#34D399]">
                    {stage.pass}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-[#34D399]/80">
                    PASS
                  </div>
                </div>
                <div className="surface-well pill-warn rounded-xl px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-[#FBBF24]">
                    {stage.warn}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-[#FBBF24]/80">
                    WARN
                  </div>
                </div>
                <div className="surface-well pill-fail rounded-xl px-2.5 py-2 text-center">
                  <div className="font-mono text-base font-bold tabular-nums text-[#FB7185]">
                    {stage.fail}
                  </div>
                  <div className="font-mono text-[10px] font-semibold text-[#FB7185]/80">
                    FAIL
                  </div>
                </div>
              </div>
            </div>

            {/* Bilingual AI Assistant Card */}
            <div className="surface-card min-w-0 overflow-hidden rounded-2xl border-[#9333EA]/30 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#C084FC]">
                  AI ASSISTANT (LIVE CONTEXT)
                </span>

                <div className="flex items-center gap-1.5">
                  <div className="surface-well inline-flex rounded-full p-0.5">
                    <button
                      type="button"
                      onClick={() => setAiLang("en")}
                      className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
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
                      className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        aiLang === "ml"
                          ? "btn-accent text-white"
                          : "text-[#8E92A4] hover:text-white"
                      }`}
                    >
                      മലയാളം
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setAiPromptMode("summary")}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    aiPromptMode === "summary"
                      ? "btn-accent text-white"
                      : "btn-surface text-[#8E92A4]"
                  }`}
                >
                  Root Cause
                </button>
                <button
                  type="button"
                  onClick={() => setAiPromptMode("ticket")}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    aiPromptMode === "ticket"
                      ? "btn-accent text-white"
                      : "btn-surface text-[#8E92A4]"
                  }`}
                >
                  IT Support Ticket
                </button>
                <span className="pill-accent rounded-full px-2 py-0.5 font-mono text-[10px]">
                  {profile.mutedCount} muted
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#F3F4F6]">
                {aiPromptMode === "ticket"
                  ? profile.ticketSummary
                  : aiLang === "ml"
                  ? profile.aiMl
                  : profile.aiEn}
              </p>

              <div className="surface-well mt-3 overflow-hidden rounded-xl p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8E92A4]">
                    <Terminal className="h-3 w-3 text-[#A855F7]" />
                    {aiPromptMode === "ticket"
                      ? "Redacted IT Ticket"
                      : "CLI Fix (Read-Only Preview)"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyFix}
                    className="btn-accent inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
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
                  {outputToCopy}
                </pre>
              </div>
            </div>
          </div>

          {/* Right Column: Sample Diagnostic Findings */}
          <div className="surface-card min-w-0 flex flex-col justify-between overflow-hidden rounded-2xl p-3.5 sm:p-4 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#A855F7]" />
                  <h2 className="text-sm font-bold text-white">
                    Category Modules ({profile.label})
                  </h2>
                </div>

                <div className="surface-well inline-flex rounded-full p-0.5">
                  <button
                    type="button"
                    onClick={() => setFilterMode("all")}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                      filterMode === "all"
                        ? "btn-accent text-white"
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
                        ? "btn-accent text-white"
                        : "text-[#8E92A4] hover:text-white"
                    }`}
                  >
                    Warn / Fail
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {visibleFindings.length === 0 ? (
                  <div className="surface-well rounded-xl px-4 py-6 text-center font-mono text-xs text-[#8E92A4]">
                    Running simulated checks for {profile.label}…
                  </div>
                ) : (
                  visibleFindings.map((item) => {
                    const isOpen = expandedId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="surface-well overflow-hidden rounded-xl"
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
                              <span className="pill-accent shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold">
                                {item.layer}
                              </span>
                              {item.deviceTag && (
                                <span className="pill-pass shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[9.5px] font-bold">
                                  {item.deviceTag}
                                </span>
                              )}
                              <span
                                className={`break-words font-bold text-white ${findingTextSize}`}
                              >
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

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#8E92A4]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F3F4F6]">
                <ShieldAlert className="h-3.5 w-3.5 text-[#A855F7]" />
                Sample Simulation Only — Not scanning your live OS or network.
              </span>
              <span className="font-mono text-[10px] text-[#C084FC]">
                NetGit v5.2.7 Simulation
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
