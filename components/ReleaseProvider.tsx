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

export type DownloadVariant = "installer" | "portable" | "linux";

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
    const controller = new AbortController();

    async function loadLatestRelease() {
      try {
        const res = await fetch(GITHUB_LATEST_API_URL, {
          headers: { Accept: "application/vnd.github+json" },
          signal: controller.signal,
        });
        if (!res.ok) return;
        const payload = (await res.json()) as GitHubReleasePayload;
        if (!controller.signal.aborted && payload?.tag_name) {
          setRelease(normalizeGitHubRelease(payload));
        }
      } catch {
        // Keep FALLBACK_RELEASE on rate limit, offline state, or abort
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadLatestRelease();

    return () => {
      controller.abort();
    };
  }, []);

  const triggerDownload = useCallback(
    (variant: DownloadVariant = "installer") => {
      const targetUrl =
        variant === "portable"
          ? release.portableUrl
          : variant === "linux"
          ? release.linuxUrl
          : release.installerUrl;
      const targetName =
        variant === "portable"
          ? release.portableName
          : variant === "linux"
          ? release.linuxName
          : release.installerName;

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
