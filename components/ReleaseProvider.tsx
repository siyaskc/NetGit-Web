"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  FALLBACK_RELEASE,
  GITHUB_LATEST_API_URL,
  normalizeGitHubRelease,
  type GitHubReleasePayload,
  type ReleaseInfo,
} from "@/lib/release";

export type DownloadVariant = "installer" | "portable";

interface ReleaseContextValue {
  release: ReleaseInfo;
  isLoading: boolean;
  activeDownload: DownloadVariant | null;
  isModalOpen: boolean;
  triggerDownload: (variant?: DownloadVariant) => void;
  closeModal: () => void;
}

const ReleaseContext = createContext<ReleaseContextValue | null>(null);

export function ReleaseProvider({ children }: { children: React.ReactNode }) {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);
  const [isLoading, setIsLoading] = useState(true);
  const [activeDownload, setActiveDownload] = useState<DownloadVariant | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadLatestRelease() {
      try {
        const res = await fetch("/api/latest-release", {
          cache: "no-store",
        });
        if (res.ok) {
          const data = (await res.json()) as ReleaseInfo;
          if (!cancelled && data?.version) {
            setRelease(data);
            return;
          }
        }
      } catch {
        // Ignore API route fetch error and attempt direct public GitHub fallback
      }

      try {
        const ghRes = await fetch(GITHUB_LATEST_API_URL, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (ghRes.ok) {
          const payload = (await ghRes.json()) as GitHubReleasePayload;
          if (!cancelled) {
            setRelease(normalizeGitHubRelease(payload));
          }
        }
      } catch {
        // Keep FALLBACK_RELEASE on rate limit or offline state
      }
    }

    loadLatestRelease().finally(() => {
      if (!cancelled) {
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const triggerDownload = useCallback(
    (variant: DownloadVariant = "installer") => {
      const targetUrl =
        variant === "portable" ? release.portableUrl : release.installerUrl;
      const targetName =
        variant === "portable" ? release.portableName : release.installerName;

      const link = document.createElement("a");
      link.href = targetUrl;
      link.download = targetName;
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setActiveDownload(variant);
      setIsModalOpen(true);
    },
    [release]
  );

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const value = useMemo<ReleaseContextValue>(
    () => ({
      release,
      isLoading,
      activeDownload,
      isModalOpen,
      triggerDownload,
      closeModal,
    }),
    [release, isLoading, activeDownload, isModalOpen, triggerDownload, closeModal]
  );

  return (
    <ReleaseContext.Provider value={value}>{children}</ReleaseContext.Provider>
  );
}

export function useLatestRelease() {
  const ctx = useContext(ReleaseContext);
  if (!ctx) {
    throw new Error("useLatestRelease must be used within a ReleaseProvider");
  }
  return ctx;
}
