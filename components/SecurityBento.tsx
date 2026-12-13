"use client";

import React from "react";
import { motion } from "framer-motion";
import { EyeOff, KeyRound, ShieldAlert, CheckCheck } from "lucide-react";

const SECURITY_CARDS = [
  {
    icon: ShieldAlert,
    badge: "EndpointCheck.ps1 & Linux",
    title: "Background Endpoint Security Suite",
    description:
      "Runs 65 Windows posture checks (EndpointCheck.ps1) and 66 Linux checks (EndpointCheck_Linux.py) asynchronously in the background—presenting detailed risk PoCs in a dedicated window.",
    meta: "Zero UI blocking during deep audits",
  },
  {
    icon: KeyRound,
    badge: "DPAPI & 0600 · Masked AI",
    title: "Encrypted Keys & Masked BYOK Prompts",
    description:
      "Stores BYOK AI, VirusTotal, AbuseIPDB, and Supabase keys locally with endpoint-change key guards and two-step peer confirmation before external lookups fire.",
    meta: "Preview exact redacted prompts first",
  },
  {
    icon: EyeOff,
    badge: "Default ON",
    title: "Automatic Export Anonymization",
    description:
      "Every PDF, HTML, TXT, and JSON export masks internal IPs, hostnames, emails, tokens, webhooks, and path usernames automatically (use --no-anonymize only to opt out).",
    meta: "Opt-out flag: --no-anonymize",
  },
  {
    icon: CheckCheck,
    badge: "SHA256SUMS.txt",
    title: "Verify Download & Safe Upgrades",
    description:
      "Built-in Verify a download… (sidebar & python cli.py verify) checks installers and netgit-linux-x86_64 with OS-specific PowerShell / sha256sum commands alongside safe in-place upgrades.",
    meta: "Verified against SHA256SUMS.txt",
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
          <span className="skeuo-well inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
            Endpoint &amp; Network Trust Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
            Hardened by default, everywhere.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E92A4] sm:text-lg">
            Combines the 65+ check Background Endpoint Security suite with
            validated{" "}
            <code className="font-mono text-sm text-[#C084FC]">
              smb_host / rdp_host
            </code>{" "}
            probes, private capture folders, and default export anonymization.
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
                className="skeuo-card skeuo-interactive flex h-full flex-col justify-between rounded-[22px] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="skeuo-well inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#C084FC]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="skeuo-well rounded-full px-3 py-1 font-mono text-[11px] font-medium text-[#8E92A4]">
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
