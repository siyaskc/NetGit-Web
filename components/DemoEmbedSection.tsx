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
          <span className="surface-well inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-[#C084FC]">
            <MonitorPlay className="h-3.5 w-3.5 text-[#A855F7]" />
            Interactive Sample Simulation
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
            Explore the v5.2.7 Workstation.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E92A4] sm:text-lg">
            Test fast host discovery with confirmed{" "}
            <strong className="text-white">Refresh from the start</strong>,
            inspect <strong className="text-white">11 modules / 23 checks</strong>{" "}
            across all 4 categories, explore{" "}
            <code className="font-mono text-sm text-[#C084FC]">netdiscover</code>{" "}
            peer mapping with <strong className="text-white">This Device</strong>,
            and switch the AI Assistant between{" "}
            <strong className="text-white">EN / മലയാളം</strong>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="surface-card mt-10 overflow-hidden rounded-[2rem] p-2.5 sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 pt-1">
            <div className="flex items-center gap-2.5">
              <div
                className="hidden items-center gap-1.5 sm:flex"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#FB7185]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/80" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F3F4F6]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#A855F7]" />
                NetGit v5.2.7 Simulation · Offline Sample Telemetry Only
              </span>
            </div>

            <a
              href="/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-surface inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#C084FC]"
            >
              <span>Open Full-Screen (/demo)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="surface-well overflow-hidden rounded-[1.45rem] bg-[#141519]">
            <iframe
              src="/demo"
              title="NetGit v5.2.7 Interactive Workstation Simulation"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-[880px] w-full border-0 bg-[#141519] sm:h-[780px] lg:h-[720px]"
            />
          </div>

          <p className="mt-3 px-2 text-center text-xs text-[#8E92A4]">
            Interactive sample simulation running offline sample data (zero live
            OS or network scanning inside your browser). If embedded frames are
            blocked,{" "}
            <a
              href="/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C084FC] underline underline-offset-2 hover:text-white"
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
