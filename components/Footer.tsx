"use client";

import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { NetGitLogoSvg } from "@/components/ui/NetGitLogoSvg";
import { useLatestRelease } from "@/components/ReleaseProvider";
import { useContactModal } from "@/components/ContactProvider";
import { DEVELOPER_PORTFOLIO_URL, GITHUB_REPO_URL } from "@/lib/release";

export function Footer() {
  const { release } = useLatestRelease();
  const { openContact } = useContactModal();

  return (
    <footer className="border-t border-slate-200/80 bg-white px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <NetGitLogoSvg size={30} animated={false} />
            <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-tight text-[#0B1120]">
              NetGit
            </span>
            <span className="rounded-full border border-blue-200/60 bg-blue-50/90 px-2.5 py-0.5 text-xs font-medium tracking-wide text-blue-600 shadow-xs">
              {release.version}
            </span>
          </div>
          <p className="text-sm text-[#475569]">
            &copy; 2026 NetGit by Siyas. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#475569]">
          <a href="#engine" className="transition-colors hover:text-blue-600">
            Engine
          </a>
          <a href="#features" className="transition-colors hover:text-blue-600">
            Features
          </a>
          <a href="#security" className="transition-colors hover:text-blue-600">
            Security
          </a>
          <button
            type="button"
            onClick={openContact}
            className="cursor-pointer transition-colors hover:text-blue-600"
          >
            Support
          </button>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-blue-600"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={DEVELOPER_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-blue-600"
          >
            <span>Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-600 hover:underline"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>SHA-256</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
