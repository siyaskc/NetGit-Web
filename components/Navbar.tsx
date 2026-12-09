"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { NetGitLogoSvg } from "@/components/ui/NetGitLogoSvg";
import { PeachPillButton } from "@/components/ui/PeachPillButton";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "Engine", href: "#engine" },
  { label: "Demo", href: "#demo" },
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "Support", href: "#contact" },
];

export function Navbar() {
  const { release, triggerDownload } = useLatestRelease();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-3 rounded-full px-3.5 py-2 transition-all duration-300 sm:px-4 ${
            scrolled ? "liquid-glass-strong" : "liquid-glass"
          }`}
        >
          {/* Left: 3-Node SVG Logo + NetGit + Minimal Version Pill */}
          <a
            href="#"
            className="flex shrink-0 items-center gap-2.5 pl-1 focus:outline-none"
          >
            <NetGitLogoSvg size={32} animated />
            <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-tight text-[#0B1120] dark:text-white">
              NetGit
            </span>
            <span className="rounded-full border border-blue-200/60 bg-blue-50/90 px-2.5 py-0.5 text-xs font-medium tracking-wide text-blue-600 shadow-xs dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-sky-300">
              {release.version}
            </span>
          </a>

          {/* Center: Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-[#475569] transition-colors hover:bg-white/75 hover:text-[#0B1120] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right: Header Light/Dark Toggle + Pill CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            <div>
              <ThemeToggle />
            </div>

            <div className="hidden md:block">
              <PeachPillButton
                size="sm"
                variant="primary"
                icon="download"
                onClick={() => triggerDownload("installer")}
                ariaLabel={`Download ${release.installerName}`}
              >
                Download .exe
              </PeachPillButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#0B1120] ring-1 ring-slate-200/70 transition-colors hover:bg-white dark:border-white/15 dark:bg-slate-900/75 dark:text-white dark:ring-white/10 dark:hover:bg-slate-800 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Liquid Glass Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="liquid-glass-strong mt-2 rounded-3xl p-4 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-blue-50/70 hover:text-[#0B1120] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-200/60 pt-3 dark:border-white/10 sm:hidden">
                <span className="text-xs font-medium text-[#475569] dark:text-slate-300">
                  Appearance
                </span>
                <ThemeToggle showLabels />
              </div>

              <div className="mt-3 border-t border-slate-200/60 pt-3 dark:border-white/10 md:hidden">
                <PeachPillButton
                  size="md"
                  variant="primary"
                  icon="download"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    triggerDownload("installer");
                  }}
                >
                  Download {release.installerName}
                </PeachPillButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
