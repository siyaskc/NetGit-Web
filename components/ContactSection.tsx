"use client";

import React from "react";
import { motion } from "framer-motion";
import { SupportForm } from "@/components/SupportForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="liquid-glass liquid-glass-hover rounded-3xl p-7 sm:p-9"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0B1120] dark:text-white sm:text-3xl">
              Need some support?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300 sm:text-base">
              Have a question, found a bug, or want to share feedback on NetGit?
              Drop a quick message below.
            </p>
          </div>

          <div className="mt-7">
            <SupportForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
