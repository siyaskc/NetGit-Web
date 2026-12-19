"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  CheckSquare,
  RotateCcw,
  Shield,
  Square,
  Ticket,
} from "lucide-react";

type CategoryId = "IT Support" | "Networking" | "Topology" | "Security";

const CATEGORY_MODULES: Record<
  CategoryId,
  { id: string; label: string; checks: number }[]
> = {
  "IT Support": [
    { id: "m-1", label: "Physical Link, Adapter & Wi-Fi", checks: 3 },
    { id: "m-2", label: "IP, DHCP Lease & Gateway RTT", checks: 2 },
    { id: "m-3", label: "DNS Split Test & Hosts / Proxy", checks: 2 },
  ],
  Networking: [
    { id: "m-4", label: "Path-MTU & Multi-Hop Trace", checks: 2 },
    { id: "m-5", label: "Watch Board Throughput & Jitter", checks: 2 },
    { id: "m-6", label: "Linux ip / systemctl Diagnostics", checks: 2 },
  ],
  Topology: [
    { id: "m-7", label: "netdiscover / Get-NetNeighbor Sweep", checks: 2 },
    { id: "m-8", label: "Hostname Resolution & This Device", checks: 2 },
  ],
  Security: [
    { id: "m-9", label: "Endpoint Security & Skipped Reasons", checks: 2 },
    { id: "m-10", label: "Built-in Nmap & Wireshark / TShark", checks: 2 },
    { id: "m-11", label: "TLS Chain & XML / HTML / PDF Reports", checks: 2 },
  ],
};

function ReadOnlyShieldGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="rgba(139, 92, 246, 0.16)" />
      <path
        d="M21 9L30 13V20.5C30 26.2 26.1 31.1 21 33C15.9 31.1 12 26.2 12 20.5V13L21 9Z"
        stroke="#A855F7"
        strokeWidth="2"
        fill="#121318"
      />
      <path
        d="M17.5 21L20 23.5L25 18"
        stroke="#C084FC"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AuditRadarGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="rgba(139, 92, 246, 0.16)" />
      <circle cx="21" cy="21" r="10" stroke="#8B5CF6" strokeWidth="1.6" />
      <circle cx="21" cy="21" r="5.5" stroke="#C084FC" strokeWidth="1.8" />
      <line
        x1="21"
        y1="21"
        x2="28"
        y2="14"
        stroke="#A855F7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="21" r="2.2" fill="#A855F7" />
      <circle cx="28" cy="14" r="2" fill="#FFFFFF" />
    </svg>
  );
}

function CategoryMatrixGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="rgba(139, 92, 246, 0.16)" />
      <rect x="11" y="12" width="8" height="8" rx="2.5" fill="#9333EA" />
      <rect
        x="23"
        y="12"
        width="8"
        height="8"
        rx="2.5"
        stroke="#A855F7"
        strokeWidth="1.8"
        fill="#121318"
      />
      <rect
        x="11"
        y="23"
        width="8"
        height="8"
        rx="2.5"
        stroke="#C084FC"
        strokeWidth="1.8"
        fill="#121318"
      />
      <rect x="23" y="23" width="8" height="8" rx="2.5" fill="#C084FC" />
    </svg>
  );
}

export function EnginePillars() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("IT Support");
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    Object.values(CATEGORY_MODULES)
      .flat()
      .forEach((mod) => {
        initial[mod.id] = true;
      });
    return initial;
  });
  const [refreshPrompt, setRefreshPrompt] = useState<
    "idle" | "confirm" | "refreshed"
  >("idle");

  const toggleModule = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allModules = Object.values(CATEGORY_MODULES).flat();
  const selectedModules = allModules.filter((m) => checkedMap[m.id]).length;
  const selectedChecks = allModules.reduce(
    (sum, m) => (checkedMap[m.id] ? sum + m.checks : sum),
    0
  );

  const handleRefreshAction = () => {
    if (refreshPrompt === "idle") {
      setRefreshPrompt("confirm");
      return;
    }
    if (refreshPrompt === "confirm") {
      setRefreshPrompt("refreshed");
      window.setTimeout(() => setRefreshPrompt("idle"), 2200);
    }
  };

  return (
    <section
      id="engine"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="surface-well inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
            v5.2.7 Diagnostic Architecture &amp; Fast Startup
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
            Safe standard launch. Full context in seconds.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E92A4] sm:text-lg">
            Launches cleanly as a standard Windows user (
            <code className="rounded bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-sm font-medium text-[#C084FC]">
              asInvoker
            </code>
            ), resolves hostname, adapter, IP, gateway, and DNS on startup, and
            exposes all 4 scan categories immediately with on-demand elevation
            when needed.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Pillar 1: asInvoker Standard Launch & On-Demand Elevation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="surface-card surface-interactive flex flex-col justify-between rounded-[22px] p-7"
          >
            <div>
              <ReadOnlyShieldGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                Standard-User Launch &amp; Privacy Guard
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                Starts without mandatory UAC prompts on Windows so everyday
                read-only diagnostics run safely out of the box. Deep Endpoint
                Security checks and privileged Nmap or Wireshark actions offer
                optional on-demand elevation, while Privacy Guard redacts
                exports and AI requests by default.
              </p>
              <div className="surface-well mt-4 space-y-2 rounded-2xl p-3.5 text-xs">
                <div className="flex items-center justify-between text-[#F3F4F6]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Shield className="h-3.5 w-3.5 text-[#34D399]" />
                    Read-only Layer 1–7 scans
                  </span>
                  <span className="pill-pass rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold">
                    Standard User
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#8E92A4]">
                  <span>Deep Endpoint &amp; Nmap / TShark</span>
                  <span className="pill-accent rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold">
                    On-Demand UAC
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-[#C084FC]">
              <span>asInvoker · Privacy Guard Active</span>
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            </div>
          </motion.div>

          {/* Pillar 2: Fast Host Discovery & Confirmed Refresh */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="surface-card surface-interactive flex flex-col justify-between rounded-[22px] p-7"
          >
            <div>
              <AuditRadarGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                Instant Host Discovery &amp; Clean Refresh
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                Immediately populates local hostname, active interface, local
                IP, default gateway, and DNS servers at startup across Windows
                and Linux (with{" "}
                <code className="font-mono text-xs text-[#C084FC]">
                  localhost
                </code>{" "}
                browser GUI parity). Use the confirmed{" "}
                <strong className="text-white">Refresh from the start</strong>{" "}
                action to re-detect context after switching adapters or VPNs.
              </p>

              <div className="surface-well mt-4 space-y-2 rounded-2xl p-3.5 font-mono text-[11px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#8E92A4]">Host / Adapter</span>
                  <span className="text-white">WS-SAMPLE-01 · Wi-Fi</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#8E92A4]">IP / Gateway</span>
                  <span className="text-[#C084FC]">
                    198.51.100.42 → 198.51.100.1
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[#8E92A4]">DNS Resolver</span>
                  <button
                    type="button"
                    onClick={handleRefreshAction}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
                      refreshPrompt === "confirm"
                        ? "btn-accent text-white"
                        : refreshPrompt === "refreshed"
                        ? "pill-pass"
                        : "btn-surface text-[#C084FC]"
                    }`}
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>
                      {refreshPrompt === "confirm"
                        ? "Confirm Reset?"
                        : refreshPrompt === "refreshed"
                        ? "Context Refreshed"
                        : "Refresh from the start"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-[#C084FC]">
              <span>Confirmed Context Re-Detection</span>
              <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
            </div>
          </motion.div>

          {/* Pillar 3: 4 Scan Categories (11 Modules / 23 Core Checks) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="surface-card surface-interactive flex flex-col justify-between rounded-[22px] p-7"
          >
            <div>
              <CategoryMatrixGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                4 Scan Categories · 11 Modules / 23 Checks
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                Every category is immediately visible on launch with selectable
                module checkboxes and ready-to-send IT Support ticket summaries.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(
                  ["IT Support", "Networking", "Topology", "Security"] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      activeCategory === cat
                        ? "btn-accent text-white"
                        : "btn-surface text-[#8E92A4]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-3 space-y-1.5">
                {CATEGORY_MODULES[activeCategory].map((mod) => {
                  const checked = !!checkedMap[mod.id];
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className="surface-well flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#A855F7]/35"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {checked ? (
                          <CheckSquare className="h-4 w-4 shrink-0 text-[#A855F7]" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-[#626678]" />
                        )}
                        <span className="truncate">{mod.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#8E92A4]">
                        {mod.checks} checks
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#C084FC]">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
                {selectedModules}/11 modules ({selectedChecks} checks)
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-[#8E92A4]">
                <Ticket className="h-3 w-3 text-[#A855F7]" />
                Ticket Prep
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
