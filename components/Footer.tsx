"use client";

import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { NetGitLogoSvg } from "@/components/ui/NetGitLogoSvg";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { useContactModal } from "@/components/ContactProvider";
import {
  DEVELOPER_PORTFOLIO_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/release";

export function Footer() {
  const { release } = useLatestRelease();
  const { openContact } = useContactModal();

  return (
    <footer className="surface-card rounded-none border-x-0 border-b-0 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <span className="surface-well inline-flex h-8 w-8 items-center justify-center rounded-xl p-1">
              <NetGitLogoSvg size={22} animated={false} />
            </span>
            <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-tight text-white">
              NetGit
            </span>
            <span className="pill-accent rounded-full px-2.5 py-0.5 font-mono text-xs font-medium">
              {release.version}
            </span>
          </div>
          <p className="text-sm font-medium text-[#F3F4F6]">
            Created by{" "}
            <a
              href={DEVELOPER_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C084FC] hover:underline"
            >
              Siyas (siyaskc)
            </a>{" "}
            — Network Security Engineer &amp; SOC Analyst
          </p>
          <p className="text-xs text-[#8E92A4]">
            &copy; 2026 NetGit by Siyas. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#8E92A4]">
          <a href="#engine" className="transition-colors hover:text-[#C084FC]">
            Capabilities
          </a>
          <a href="#demo" className="transition-colors hover:text-[#C084FC]">
            Simulation
          </a>
          <a
            href="#features"
            className="transition-colors hover:text-[#C084FC]"
          >
            Deep Dive
          </a>
          <a
            href="#security"
            className="transition-colors hover:text-[#C084FC]"
          >
            Security
          </a>
          <a href="#install" className="transition-colors hover:text-[#C084FC]">
            Downloads
          </a>
          <button
            type="button"
            onClick={openContact}
            className="cursor-pointer transition-colors hover:text-[#C084FC]"
          >
            Support
          </button>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#C084FC]"
          >
            <span>Source</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#C084FC]"
          >
            <span>v5.2.7 Release</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={DEVELOPER_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#C084FC]"
          >
            <span>Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#C084FC] hover:underline"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>SHA-256</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
