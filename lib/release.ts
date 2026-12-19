export interface ReleaseInfo {
  version: string;
  releaseName: string;
  installerName: string;
  installerUrl: string;
  installerSize: string;
  installerBytes: number;
  portableName: string;
  portableUrl: string;
  portableSize: string;
  portableBytes: number;
  linuxName: string;
  linuxUrl: string;
  linuxSize: string;
  linuxBytes: number;
  checksumUrl: string;
  publishedAt: string;
  formattedDate: string;
  releaseNotesUrl: string;
  source: "github" | "fallback";
}

export const GITHUB_REPO_URL = "https://github.com/siyaskc/NetGit";
export const GITHUB_RELEASES_URL =
  "https://github.com/siyaskc/NetGit/releases/tag/v5.2.7";
export const GITHUB_LATEST_API_URL =
  "https://api.github.com/repos/siyaskc/NetGit/releases/latest";
export const DEVELOPER_PORTFOLIO_URL = "https://siyas.vercel.app/";
export const PRODUCTION_SITE_URL = "https://net-git.pages.dev";
export const WINGET_PACKAGE_ID = "siyaskc.NetGit";

export const LATEST_COMMIT_SHORT = "b291fc5";
export const LATEST_SHA256_SUMS = [
  {
    file: "NetGit-Setup-v5.2.7.exe",
    sha256:
      "c52f43cc50fb96cc835a63d10d8fc77e38a6313b5aa3940695e483b31365442c",
  },
  {
    file: "netgit.exe",
    sha256:
      "8c3c87a8a185dc7dd5d952a9146487b832230743c42d7f8e99be74247f2de59d",
  },
  {
    file: "netgit-linux-x86_64",
    sha256:
      "60fb38973cc0c0dc07bf1fddee2445ef05ee8487546d84e35432470d6e7bad2c",
  },
] as const;

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: "v5.2.7",
  releaseName: "NetGit 5.2.7",
  installerName: "NetGit-Setup-v5.2.7.exe",
  installerUrl:
    "https://github.com/siyaskc/NetGit/releases/download/v5.2.7/NetGit-Setup-v5.2.7.exe",
  installerSize: "16.7 MB",
  installerBytes: 17512266,
  portableName: "netgit.exe",
  portableUrl:
    "https://github.com/siyaskc/NetGit/releases/download/v5.2.7/netgit.exe",
  portableSize: "20.3 MB",
  portableBytes: 21271801,
  linuxName: "netgit-linux-x86_64",
  linuxUrl:
    "https://github.com/siyaskc/NetGit/releases/download/v5.2.7/netgit-linux-x86_64",
  linuxSize: "70.3 MB",
  linuxBytes: 73748128,
  checksumUrl:
    "https://github.com/siyaskc/NetGit/releases/download/v5.2.7/SHA256SUMS.txt",
  publishedAt: "2026-12-19T07:43:27Z",
  formattedDate: "Dec 19, 2026",
  releaseNotesUrl: "https://github.com/siyaskc/NetGit/releases/tag/v5.2.7",
  source: "fallback",
};

export interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

export interface GitHubReleasePayload {
  tag_name?: string;
  name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

/**
 * Strictly validates that URLs fetched from GitHub Releases API belong
 * to the official https://github.com/siyaskc/NetGit/ repository path.
 */
export function sanitizeNetGitUrl(rawUrl: unknown, fallbackUrl: string): string {
  if (typeof rawUrl !== "string") {
    return fallbackUrl;
  }
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === "https:" &&
      parsed.hostname === "github.com" &&
      parsed.pathname.startsWith("/siyaskc/NetGit/")
    ) {
      return parsed.toString();
    }
  } catch {
    return fallbackUrl;
  }
  return fallbackUrl;
}

export function sanitizeVersionTag(rawTag: unknown): string {
  if (typeof rawTag !== "string") {
    return FALLBACK_RELEASE.version;
  }
  const trimmed = rawTag.trim();
  if (/^v?[0-9]+\.[0-9]+(\.[0-9]+)?(-[a-zA-Z0-9.-]+)?$/.test(trimmed)) {
    return trimmed;
  }
  return FALLBACK_RELEASE.version;
}

export function sanitizeAssetName(
  rawName: unknown,
  fallbackName: string
): string {
  if (typeof rawName !== "string") {
    return fallbackName;
  }
  const trimmed = rawName.trim();
  if (/^[a-zA-Z0-9._-]+$/.test(trimmed) && trimmed.length <= 80) {
    return trimmed;
  }
  return fallbackName;
}

export function formatBytesToMB(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return FALLBACK_RELEASE.installerSize;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatReleaseDate(isoDate?: string): string {
  if (!isoDate) {
    return FALLBACK_RELEASE.formattedDate;
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return FALLBACK_RELEASE.formattedDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function normalizeGitHubRelease(
  payload: GitHubReleasePayload
): ReleaseInfo {
  const assets = Array.isArray(payload.assets) ? payload.assets : [];

  const installerAsset =
    assets.find((asset) => /^NetGit-Setup-.*\.exe$/i.test(asset.name)) ??
    assets.find((asset) => /setup.*\.exe$/i.test(asset.name));

  const portableAsset =
    assets.find((asset) => /^netgit\.exe$/i.test(asset.name)) ??
    assets.find(
      (asset) =>
        /\.exe$/i.test(asset.name) && asset.name !== installerAsset?.name
    );

  const linuxAsset =
    assets.find((asset) => /^netgit-linux-x86_64$/i.test(asset.name)) ??
    assets.find((asset) => /linux/i.test(asset.name));

  const checksumAsset = assets.find((asset) =>
    /sha256|checksum/i.test(asset.name)
  );

  const version = sanitizeVersionTag(payload.tag_name);
  const safeReleaseName =
    typeof payload.name === "string" && payload.name.trim().length > 0
      ? payload.name.trim().slice(0, 80)
      : `NetGit ${version}`;

  return {
    version,
    releaseName: safeReleaseName,
    installerName: sanitizeAssetName(
      installerAsset?.name,
      FALLBACK_RELEASE.installerName
    ),
    installerUrl: sanitizeNetGitUrl(
      installerAsset?.browser_download_url,
      FALLBACK_RELEASE.installerUrl
    ),
    installerSize: installerAsset
      ? formatBytesToMB(installerAsset.size)
      : FALLBACK_RELEASE.installerSize,
    installerBytes:
      typeof installerAsset?.size === "number" && installerAsset.size > 0
        ? installerAsset.size
        : FALLBACK_RELEASE.installerBytes,
    portableName: sanitizeAssetName(
      portableAsset?.name,
      FALLBACK_RELEASE.portableName
    ),
    portableUrl: sanitizeNetGitUrl(
      portableAsset?.browser_download_url,
      FALLBACK_RELEASE.portableUrl
    ),
    portableSize: portableAsset
      ? formatBytesToMB(portableAsset.size)
      : FALLBACK_RELEASE.portableSize,
    portableBytes:
      typeof portableAsset?.size === "number" && portableAsset.size > 0
        ? portableAsset.size
        : FALLBACK_RELEASE.portableBytes,
    linuxName: sanitizeAssetName(
      linuxAsset?.name,
      FALLBACK_RELEASE.linuxName
    ),
    linuxUrl: sanitizeNetGitUrl(
      linuxAsset?.browser_download_url,
      FALLBACK_RELEASE.linuxUrl
    ),
    linuxSize: linuxAsset
      ? formatBytesToMB(linuxAsset.size)
      : FALLBACK_RELEASE.linuxSize,
    linuxBytes:
      typeof linuxAsset?.size === "number" && linuxAsset.size > 0
        ? linuxAsset.size
        : FALLBACK_RELEASE.linuxBytes,
    checksumUrl: sanitizeNetGitUrl(
      checksumAsset?.browser_download_url,
      FALLBACK_RELEASE.checksumUrl
    ),
    publishedAt:
      typeof payload.published_at === "string"
        ? payload.published_at
        : FALLBACK_RELEASE.publishedAt,
    formattedDate: formatReleaseDate(payload.published_at),
    releaseNotesUrl: sanitizeNetGitUrl(
      payload.html_url,
      FALLBACK_RELEASE.releaseNotesUrl
    ),
    source: "github",
  };
}
