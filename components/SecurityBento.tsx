"use client";

import React from "react";
import { motion } from "framer-motion";
import { EyeOff, KeyRound, RefreshCw, ShieldCheck } from "lucide-react";

const SECURITY_CARDS = [
  {
    icon: ShieldCheck,
    badge: "Zero Cloud",
    title: "100% Offline Execution",
    description:
      "Zero telemetry—your IPs, hostnames, and configs never leave your Windows PC. Every Layer 1–7 check, socket sweep, and AI correlation runs strictly in local memory.",
    meta: "0 bytes transmitted externally",
  },
  {
    icon: KeyRound,
    badge: "Windows DPAPI",
    title: "Encrypted API Connectors",
    description:
      "Optional Windows DPAPI-encrypted local storage for VirusTotal, AbuseIPDB, Slack/Teams webhooks, and Supabase. Credentials remain locked to your Windows user profile.",
    meta: "OS-level hardware-backed vault",
  },
  {
    icon: EyeOff,
    badge: "Share-Safe",
    title: "Automatic Report Anonymization",
    description:
      "Strips sensitive hostnames, usernames, and internal IP ranges before sharing PDF, HTML, or TXT diagnostic reports externally with vendors or ticketing desks.",
    meta: "10.20.4.18 → 10.x.x.18",
  },
  {
    icon: RefreshCw,
    badge: "GitHub Releases",
    title: "In-App Update Notifier",
    description:
      "Silently checks GitHub Releases so your workstation always stays on the latest diagnostic rules and TLS audit checks—without forced background installers.",
    meta: "Verify anytime via SHA256SUMS.txt",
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
          <span className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
            Security &amp; Trust Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-5xl">
            Rock-solid security, everywhere.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-lg">
            Engineered from the ground up for enterprise change-control desks,
            air-gapped offices, and privacy-first IT operations.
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
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="liquid-glass liquid-glass-hover flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-blue-500/10 text-blue-600 dark:border-white/15 dark:bg-sky-400/15 dark:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/80 bg-white/75 px-3 py-1 font-mono text-[11px] font-medium text-[#475569] dark:border-white/15 dark:bg-white/10 dark:text-slate-300">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/60 pt-4 font-mono text-xs font-medium text-blue-600 dark:border-white/10 dark:text-sky-300">
                  <span>{card.meta}</span>
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
