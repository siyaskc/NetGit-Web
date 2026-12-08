"use client";

import React from "react";
import { motion } from "framer-motion";
import { EyeOff, KeyRound, ShieldCheck, CheckCheck } from "lucide-react";

const SECURITY_CARDS = [
  {
    icon: ShieldCheck,
    badge: "Zero Cloud",
    title: "100% Offline & Read-Only",
    description:
      "Every Layer 1–7 probe, AI root-cause rule, and socket scan runs locally across Windows & Linux. Optional BYOK cloud AI never fires unless explicitly enabled.",
    meta: "0 bytes leave your machine by default",
  },
  {
    icon: KeyRound,
    badge: "DPAPI & 0600 · Masked AI",
    title: "Encrypted Keys & Masked BYOK Prompts",
    description:
      "Stores BYOK LLM, VirusTotal, AbuseIPDB, and webhook keys in Windows DPAPI or Linux ~/.config/NetGit (0700/0600). Prompts are scrubbed with a live Preview before leaving the PC.",
    meta: "Hardware/OS-backed credential storage",
  },
  {
    icon: EyeOff,
    badge: "Default ON",
    title: "Automatic Export Anonymization",
    description:
      "Every HTML, PDF, TXT, and JSON export masks internal IPs, hostnames, emails, tokens, webhooks, and path usernames automatically (use --no-anonymize only to opt out).",
    meta: "Opt-out flag: --no-anonymize",
  },
  {
    icon: CheckCheck,
    badge: "SHA256SUMS.txt",
    title: "Verify Download & Safe Upgrades",
    description:
      "Built-in Verify a download… (GUI sidebar & python cli.py verify) validates installers and netgit-linux-x86_64 digests, while AppMutex + CloseApplications=yes upgrade Windows installs cleanly.",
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
          <span className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
            Security &amp; Trust Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-5xl">
            Hardened by default, everywhere.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-lg">
            Built with stricter scanner target validation, bounded concurrency,
            safe redirect handling, private capture folders, and default export
            anonymization.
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
