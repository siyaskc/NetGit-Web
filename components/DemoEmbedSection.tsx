"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, MonitorPlay, ShieldCheck } from "lucide-react";

export function DemoEmbedSection() {
  return (
    <section
      id="demo"
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-blue-600 dark:text-sky-300">
            <MonitorPlay className="h-3.5 w-3.5" />
            Interactive Workstation Preview
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-5xl">
            Try the NetGit v5.0.0 UI live.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-slate-300 sm:text-lg">
            Switch between{" "}
            <strong className="text-[#0B1120] dark:text-white">
              IT Support
            </strong>
            ,{" "}
            <strong className="text-[#0B1120] dark:text-white">
              Network Engineer
            </strong>
            , and{" "}
            <strong className="text-[#0B1120] dark:text-white">
              Security Audit
            </strong>{" "}
            profiles in the embedded simulation below—or launch the standalone
            view directly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="liquid-glass mt-10 overflow-hidden rounded-[2rem] p-2.5 sm:p-4"
        >
          {/* Window Chrome Header + Full-Screen / Blocked-Frame Fallback Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 pt-1">
            <div className="flex items-center gap-2.5">
              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0B1120] dark:text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB] dark:text-sky-400" />
                NetGit v5.0.0 Interactive Demo · Sample Simulation Only
              </span>
            </div>

            <a
              href="/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#2563EB] shadow-xs transition-colors hover:bg-blue-50 dark:border-sky-400/30 dark:bg-white/10 dark:text-sky-300 dark:hover:bg-white/15"
            >
              <span>Open Full-Screen (/demo)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="overflow-hidden rounded-[1.45rem] border border-slate-200/80 bg-[#EFF5FD] dark:border-white/15">
            <iframe
              src="/demo"
              title="NetGit v5.0.0 Interactive Workstation Demo (Sample Simulation)"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-[840px] w-full border-0 bg-[#EFF5FD] sm:h-[740px] lg:h-[670px]"
            />
          </div>

          <p className="mt-3 px-2 text-center text-xs text-[#475569] dark:text-slate-300">
            Interactive sample simulation running offline sample data (no live OS
            or network scanning in browser). If your browser blocks embedded
            frames,{" "}
            <a
              href="/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] dark:text-sky-300"
            >
              open /demo directly
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}
