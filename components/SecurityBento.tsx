"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCheck, EyeOff, KeyRound, ShieldAlert } from "lucide-react";

const SECURITY_CARDS = [
  {
    icon: ShieldAlert,
    badge: "asInvoker · Optional UAC",
    title: "Standard-User Safe With On-Demand Elevation",
    description:
      "Launches cleanly as a standard Windows user without forced admin prompts. Deep Endpoint Security checks (EndpointCheck.ps1 / EndpointCheck_Linux.py) and privileged Nmap or Wireshark actions elevate only on demand—and log clear skipped-check reasons whenever elevation is declined.",
    meta: "Zero forced administrator prompts",
  },
  {
    icon: EyeOff,
    badge: "Privacy Guard: Default ON",
    title: "Anonymized Exports & Outbound AI Requests",
    description:
      "Privacy Guard automatically scrubs internal IPs, peer hostnames, usernames, API tokens, webhooks, and email addresses across every XML, HTML, PDF, TXT, JSON export and outbound AI query (opt out explicitly with --no-anonymize).",
    meta: "Opt-out flag: --no-anonymize",
  },
  {
    icon: KeyRound,
    badge: "DPAPI & 0600 Storage",
    title: "Encrypted BYOK & Threat Lookup Storage",
    description:
      "Encrypts local keys for VirusTotal, AbuseIPDB, Slack/Teams webhooks, and optional AI providers via Windows DPAPI or Linux 0600 permissions, with endpoint-change key guards and preview prompts before dispatch.",
    meta: "Preview exact redacted prompts first",
  },
  {
    icon: CheckCheck,
    badge: "Windows + Linux Parity",
    title: "Verified Checksums & Browser GUI Fallback",
    description:
      "Every installer, portable binary, and Linux x86_64 release is signed with SHA256SUMS.txt and verifiable via GUI or python cli.py verify, with identical localhost browser GUI fallback on Linux systems.",
    meta: "SHA256SUMS.txt + WinGet siyaskc.NetGit",
  },
];

export function SecurityBento() {
  return (
    <section
      id="security"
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
            Least-Privilege &amp; Privacy Guard Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
            Read-only by default, hardened everywhere.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E92A4] sm:text-lg">
            Combines <code className="font-mono text-sm text-[#C084FC]">asInvoker</code>{" "}
            standard-user execution and transparent Endpoint Security skipped-check
            reporting with Privacy Guard redaction across XML, HTML, PDF, and AI
            workflows.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SECURITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
                className="surface-card surface-interactive flex h-full flex-col justify-between rounded-[22px] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="surface-well inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#C084FC]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="surface-well rounded-full px-3 py-1 font-mono text-[11px] font-medium text-[#8E92A4]">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8E92A4]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs font-medium text-[#C084FC]">
                  <span>{card.meta}</span>
                  <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
