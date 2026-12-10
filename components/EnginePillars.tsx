"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Square } from "lucide-react";

type MiniRole = "IT Support" | "Networking" | "Topology" | "Security";

const ROLE_CHECKBOXES: Record<MiniRole, string[]> = {
  "IT Support": [
    "Physical, Adapter & Wi-Fi",
    "IP, DHCP & Gateway",
    "DNS, Proxy & Hosts",
  ],
  Networking: [
    "Path-MTU & Hop Trace",
    "Watch Throughput (Mbps)",
    "Linux ip / systemctl Check",
  ],
  Topology: [
    "Device Role Classification",
    "Interactive SVG Topology Map",
    "VLAN & ARP Neighbor Trace",
  ],
  Security: [
    "EndpointCheck.ps1 / Linux Suite",
    "SSL/TLS Certificate & DPI",
    "Port Sweep & Secret Redactor",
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

function RoleMatrixGlyph() {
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
  const [activeRole, setActiveRole] = useState<MiniRole>("IT Support");
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({
    "Physical, Adapter & Wi-Fi": true,
    "IP, DHCP & Gateway": true,
    "DNS, Proxy & Hosts": true,
    "Path-MTU & Hop Trace": true,
    "Watch Throughput (Mbps)": true,
    "Linux ip / systemctl Check": true,
    "Device Role Classification": true,
    "Interactive SVG Topology Map": true,
    "VLAN & ARP Neighbor Trace": true,
    "EndpointCheck.ps1 / Linux Suite": true,
    "SSL/TLS Certificate & DPI": true,
    "Port Sweep & Secret Redactor": true,
  });

  const toggleItem = (label: string) => {
    setCheckedMap((prev) => ({ ...prev, [label]: !prev[label] }));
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
          <span className="skeuo-well inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
            v5.2.2 Desktop Architecture &amp; Endpoint Engine
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
            Unified chrome. Instant telemetry seeding.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E92A4] sm:text-lg">
            Sub-10ms initial hostname/IP seeding, unified native DWM window
            chrome, resizable navigation rail (
            <code className="rounded bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-sm font-medium text-[#C084FC]">
              A− / A+
            </code>
            ), and asynchronous Background Endpoint Security checks.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Pillar 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="skeuo-card skeuo-interactive flex flex-col justify-between rounded-[22px] p-7"
          >
            <div>
              <ReadOnlyShieldGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                Background Endpoint Security Suite
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                Runs the built-in 65-check Windows (
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  EndpointCheck.ps1
                </code>
                ) and 66-check Linux (
                <code className="rounded bg-[#121318] px-1 py-0.5 font-mono text-xs text-[#C084FC]">
                  EndpointCheck_Linux.py
                </code>
                ) posture audit asynchronously in the background, presenting full
                findings &amp; PoC details in a dedicated window.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-[#C084FC]">
              <span>Dedicated Posture &amp; PoC Window</span>
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="skeuo-card skeuo-interactive flex flex-col justify-between rounded-[22px] p-7"
          >
            <div>
              <AuditRadarGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                Unified Chrome &amp; Resizable Rail
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                Eliminates slow startup stalls with instant local hostname, OS,
                and IP seeding. Syncs Windows 11 DWM caption bars cleanly, and
                replaces fixed width toggles with smooth draggable rail resizing
                and <strong className="text-white">A− / A+</strong> typography
                scaling controls.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-[#C084FC]">
              <span>Instant Local Seeding · Drag Resizer</span>
              <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
            className="skeuo-card skeuo-interactive flex flex-col justify-between rounded-[22px] p-7"
          >
            <div>
              <RoleMatrixGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                Pictorial Topology &amp; Profiles
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                Automatically classifies devices across{" "}
                <code className="font-mono text-xs text-[#C084FC]">
                  router, firewall, switch, ap, server, workstation, laptop
                </code>{" "}
                and renders interactive SVG topology maps alongside customizable
                diagnostic modules.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(["IT Support", "Networking", "Topology", "Security"] as const).map(
                  (role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setActiveRole(role)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        activeRole === role
                          ? "btn-violet text-white"
                          : "btn-skeuo text-[#8E92A4]"
                      }`}
                    >
                      {role}
                    </button>
                  )
                )}
              </div>

              <div className="mt-3 space-y-1.5">
                {ROLE_CHECKBOXES[activeRole].map((label) => {
                  const checked = !!checkedMap[label];
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => toggleItem(label)}
                      className="skeuo-well flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#A855F7]/35"
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-[#A855F7]" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-[#626678]" />
                      )}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
