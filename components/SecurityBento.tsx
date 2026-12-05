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
          <span className="inline-flex items-center rounded-full border border-blue-200/60 bg-blue-50/90 px-3 py-1 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
            Security &amp; Trust Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] sm:text-5xl">
            Rock-solid security, everywhere.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Engineered from the ground up for enterprise change-control desks,
            air-gapped offices, and privacy-first IT operations.
          </p>
        </motion.div>

        {/* 2x2 Bento Grid */}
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
                className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-sm transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.12)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-[#475569]">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0B1120]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-xs font-medium text-blue-600">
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
