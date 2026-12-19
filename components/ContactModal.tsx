"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useContactModal } from "@/components/ContactProvider";
import { SupportForm } from "@/components/SupportForm";

export function ContactModal() {
  const { isContactOpen, closeContact } = useContactModal();

  useEffect(() => {
    if (!isContactOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeContact();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isContactOpen, closeContact]);

  return (
    <AnimatePresence>
      {isContactOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContact}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="surface-strong relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
              <div>
                <h2
                  id="support-modal-title"
                  className="text-xl font-bold text-white"
                >
                  Need some support?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#8E92A4]">
                  Have a question, found a bug, or want to share feedback on
                  NetGit? Drop a quick message below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeContact}
                aria-label="Close support dialog"
                className="btn-surface inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#8E92A4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <SupportForm />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
