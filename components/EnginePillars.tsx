"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckSquare, Square } from "lucide-react";

type MiniRole = "IT Support" | "Network" | "Security";

const ROLE_CHECKBOXES: Record<MiniRole, string[]> = {
  "IT Support": [
    "APIPA & DHCP Lease",
    "DNS vs Raw IP Split",
    "Proxy & Hosts Audit",
  ],
  Network: ["Path-MTU (1472B)", "5-Hop Tracert", "VLAN & MAC Random"],
  Security: [
    "Multi-Thread Port Scan",
    "TLS & DPI Check",
    "VirusTotal / AbuseIPDB",
  ],
};

function ReadOnlyShieldGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="#EFF6FF" />
      <path
        d="M21 9L30 13V20.5C30 26.2 26.1 31.1 21 33C15.9 31.1 12 26.2 12 20.5V13L21 9Z"
        stroke="#2563EB"
        strokeWidth="2"
        fill="#FFFFFF"
      />
      <path
        d="M17.5 21L20 23.5L25 18"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AuditRadarGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="#EFF6FF" />
      <circle cx="21" cy="21" r="10" stroke="#93C5FD" strokeWidth="1.6" />
      <circle cx="21" cy="21" r="5.5" stroke="#2563EB" strokeWidth="1.8" />
      <line
        x1="21"
        y1="21"
        x2="28"
        y2="14"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="21" r="2.2" fill="#2563EB" />
      <circle cx="28" cy="14" r="2" fill="#38BDF8" />
    </svg>
  );
}

function RoleMatrixGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="#EFF6FF" />
      <rect x="11" y="12" width="8" height="8" rx="2.5" fill="#2563EB" />
      <rect
        x="23"
        y="12"
        width="8"
        height="8"
        rx="2.5"
        stroke="#2563EB"
        strokeWidth="1.8"
        fill="#FFFFFF"
      />
      <rect
        x="11"
        y="23"
        width="8"
        height="8"
        rx="2.5"
        stroke="#38BDF8"
        strokeWidth="1.8"
        fill="#FFFFFF"
      />
      <rect x="23" y="23" width="8" height="8" rx="2.5" fill="#38BDF8" />
    </svg>
  );
}

export function EnginePillars() {
  const [activeRole, setActiveRole] = useState<MiniRole>("IT Support");
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({
    "APIPA & DHCP Lease": true,
    "DNS vs Raw IP Split": true,
    "Proxy & Hosts Audit": true,
    "Path-MTU (1472B)": true,
    "5-Hop Tracert": true,
    "VLAN & MAC Random": true,
    "Multi-Thread Port Scan": true,
    "TLS & DPI Check": true,
    "VirusTotal / AbuseIPDB": true,
  });

  const toggleItem = (label: string) => {
    setCheckedMap((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <section
      id="engine"
      className="relative scroll-mt-24 bg-[#F8FAFC]/65 px-4 py-20 backdrop-blur-[2px] sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200/70 bg-blue-50/90 px-3 py-1 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
            360° Core Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] sm:text-5xl">
            Your all-in-one diagnostic engine.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            25+ automated checks, security audits, and live monitoring —
            everything IT Support and Network Engineers need in one{" "}
            <code className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-sm font-medium text-blue-600">
              .exe
            </code>
            , zero hassle.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Pillar 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)]"
          >
            <div>
              <ReadOnlyShieldGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120]">
                Ironclad Read-Only Safety
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Inspects adapters, DNS, firewall, and registry without ever
                altering system settings automatically. Safe for locked-down
                enterprise endpoints and strict change-control policies.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-blue-600">
              <span>Zero Registry Mutations</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)]"
          >
            <div>
              <AuditRadarGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120]">
                Zero-Dependency Built-In Audits
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Built-in multi-threaded port scanner, LAN sweep, and SSL/TLS
                certificate inspector—no Nmap, Npcap drivers, or external agent
                packages required.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-blue-600">
              <span>Pure-Python LAN + TLS Engine</span>
              <span className="h-2 w-2 rounded-full bg-sky-400" />
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col justify-between rounded-3xl border border-blue-200/75 bg-white/90 p-7 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)]"
          >
            <div>
              <RoleMatrixGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120]">
                Role-Based Precision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Switch between{" "}
                <span className="font-semibold text-[#0B1120]">IT Support</span>
                ,{" "}
                <span className="font-semibold text-[#0B1120]">
                  Network Engineer
                </span>
                , and{" "}
                <span className="font-semibold text-[#0B1120]">
                  Security Analyst
                </span>{" "}
                profiles with customizable scan checkboxes.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(["IT Support", "Network", "Security"] as const).map(
                  (role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setActiveRole(role)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        activeRole === role
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-[#475569] hover:text-[#0B1120]"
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
                      className="flex w-full cursor-pointer items-center gap-2 rounded-xl bg-[#F8FAFC] px-3 py-1.5 text-left text-xs font-medium text-[#0B1120] transition-colors hover:bg-blue-50/70"
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-blue-600" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-slate-400" />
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
