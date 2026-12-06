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
    <footer className="liquid-glass border-x-0 border-b-0 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <NetGitLogoSvg size={30} animated={false} />
            <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-tight text-[#0B1120] dark:text-white">
              NetGit
            </span>
            <span className="rounded-full border border-blue-200/60 bg-blue-50/90 px-2.5 py-0.5 text-xs font-medium tracking-wide text-blue-600 shadow-xs dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-sky-300">
              {release.version}
            </span>
          </div>
          <p className="text-sm font-medium text-[#0B1120] dark:text-slate-200">
            Created by{" "}
            <a
              href={DEVELOPER_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline dark:text-sky-300"
            >
              Siyas (siyaskc)
            </a>{" "}
            — Network Security Engineer &amp; SOC Analyst
          </p>
          <p className="text-xs text-[#475569] dark:text-slate-400">
            &copy; 2026 NetGit by Siyas. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#475569] dark:text-slate-300">
          <a
            href="#engine"
            className="transition-colors hover:text-blue-600 dark:hover:text-sky-300"
          >
            Engine
          </a>
          <a
            href="#features"
            className="transition-colors hover:text-blue-600 dark:hover:text-sky-300"
          >
            Features
          </a>
          <a
            href="#security"
            className="transition-colors hover:text-blue-600 dark:hover:text-sky-300"
          >
            Security
          </a>
          <button
            type="button"
            onClick={openContact}
            className="cursor-pointer transition-colors hover:text-blue-600 dark:hover:text-sky-300"
          >
            Support
          </button>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-blue-600 dark:hover:text-sky-300"
          >
            <span>Desktop Source</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={DEVELOPER_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-blue-600 dark:hover:text-sky-300"
          >
            <span>Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={release.checksumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-sky-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>SHA-256</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
