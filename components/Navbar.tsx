"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { NetGitLogoSvg } from "@/components/ui/NetGitLogoSvg";
import { PeachPillButton } from "@/components/ui/PeachPillButton";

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
            scrolled ? "skeuo-strong" : "skeuo-card"
          }`}
        >
          {/* Left: 3-Dot Violet Network Mark + NetGit + Version Chip */}
          <a
            href="#"
            className="flex shrink-0 items-center gap-2.5 pl-1 focus:outline-none"
          >
            <span className="skeuo-well inline-flex h-9 w-9 items-center justify-center rounded-xl p-1">
              <NetGitLogoSvg size={28} animated />
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-tight text-white">
              NetGit
            </span>
            <span className="pill-violet rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold">
              {release.version}
            </span>
          </a>

          {/* Center: Smooth Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-[#8E92A4] transition-all hover:bg-[#121318] hover:text-white hover:shadow-[inset_2px_2px_6px_rgba(0,0,0,0.75)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right: Pill CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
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
              className="btn-skeuo inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Skeuomorphic Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="skeuo-strong mt-2 rounded-3xl p-4 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#8E92A4] transition-colors hover:bg-[#121318] hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-3 border-t border-white/10 pt-3 md:hidden">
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
