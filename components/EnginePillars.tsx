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
  Network: [
    "Path-MTU (1472B)",
    "Linux ip / systemctl Check",
    "VLAN & MAC Random",
  ],
  Security: [
    "Multi-Thread Port Scan",
    "TLS & Redirect Audit",
    "VirusTotal / AbuseIPDB",
  ],
};

function ReadOnlyShieldGlyph() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="12" fill="rgba(37, 99, 235, 0.12)" />
      <path
        d="M21 9L30 13V20.5C30 26.2 26.1 31.1 21 33C15.9 31.1 12 26.2 12 20.5V13L21 9Z"
        stroke="#2563EB"
        strokeWidth="2"
        fill="rgba(255, 255, 255, 0.85)"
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
      <rect width="42" height="42" rx="12" fill="rgba(37, 99, 235, 0.12)" />
      <circle cx="21" cy="21" r="10" stroke="#60A5FA" strokeWidth="1.6" />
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
      <rect width="42" height="42" rx="12" fill="rgba(37, 99, 235, 0.12)" />
      <rect x="11" y="12" width="8" height="8" rx="2.5" fill="#2563EB" />
      <rect
        x="23"
        y="12"
        width="8"
        height="8"
        rx="2.5"
        stroke="#2563EB"
        strokeWidth="1.8"
        fill="rgba(255, 255, 255, 0.85)"
      />
      <rect
        x="11"
        y="23"
        width="8"
        height="8"
        rx="2.5"
        stroke="#38BDF8"
        strokeWidth="1.8"
        fill="rgba(255, 255, 255, 0.85)"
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
    "Linux ip / systemctl Check": true,
    "VLAN & MAC Random": true,
    "Multi-Thread Port Scan": true,
    "TLS & Redirect Audit": true,
    "VirusTotal / AbuseIPDB": true,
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
          <span className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
            v4.1.0 Desktop &amp; Engine Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-5xl">
            Sub-second start. Frosted glass control.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-lg">
            25+ automated Layer 1–7 checks, AI root-cause troubleshooting, and
            built-in security audits — engineered for Windows (
            <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-sm font-medium text-blue-600 dark:text-sky-300">
              .exe
            </code>
            ) and Kali / Ubuntu (
            <code className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-sm font-medium text-blue-600 dark:text-sky-300">
              x86_64
            </code>
            ).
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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-7"
          >
            <div>
              <ReadOnlyShieldGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120] dark:text-white">
                0.4s–0.8s Cold Start &amp; Smooth Repaints
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Lazy page loading and cached frosted glass textures cut startup
                down to ~0.4s–0.8s. A debounced restore pass eliminates Windows
                minimize/restore black-box artifacts, while{" "}
                <code className="rounded bg-blue-500/10 px-1 py-0.5 font-mono text-xs text-blue-600 dark:text-sky-300">
                  AppMutex
                </code>{" "}
                +{" "}
                <code className="rounded bg-blue-500/10 px-1 py-0.5 font-mono text-xs text-blue-600 dark:text-sky-300">
                  CloseApplications=yes
                </code>{" "}
                upgrade active installs cleanly with zero registry mutations.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-200/60 pt-4 text-xs font-medium text-blue-600 dark:border-white/10 dark:text-sky-300">
              <span>Zero Registry Mutations · Clean Upgrades</span>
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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-7"
          >
            <div>
              <AuditRadarGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120] dark:text-white">
                Frosted Workstation &amp; Linux Engine
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Ships native Windows and Linux{" "}
                <code className="rounded bg-blue-500/10 px-1 py-0.5 font-mono text-xs text-blue-600 dark:text-sky-300">
                  ip / /sys / /proc / systemctl
                </code>{" "}
                diagnostics with a responsive frosted glass navigation rail,
                live environment header, and collapsible dashboard summary rail
                (latency, DNS, open ports, TLS, Ask AI Assistant, Export).
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-200/60 pt-4 text-xs font-medium text-blue-600 dark:border-white/10 dark:text-sky-300">
              <span>Zero-Dependency Windows &amp; Linux</span>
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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-7"
          >
            <div>
              <RoleMatrixGlyph />
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120] dark:text-white">
                Role-Based Precision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Switch between{" "}
                <span className="font-semibold text-[#0B1120] dark:text-white">
                  IT Support
                </span>
                ,{" "}
                <span className="font-semibold text-[#0B1120] dark:text-white">
                  Network Engineer
                </span>
                , and{" "}
                <span className="font-semibold text-[#0B1120] dark:text-white">
                  Security Analyst
                </span>{" "}
                profiles with bounded, platform-aware scan checkboxes.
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
                          ? "bg-blue-600 text-white shadow-sm"
                          : "border border-white/80 bg-white/70 text-[#475569] hover:text-[#0B1120] dark:border-white/15 dark:bg-white/10 dark:text-slate-300 dark:hover:text-white"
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
                      className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-white/70 bg-white/60 px-3 py-1.5 text-left text-xs font-medium text-[#0B1120] transition-colors hover:bg-blue-50/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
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
