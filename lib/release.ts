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
  checksumUrl: string;
  publishedAt: string;
  formattedDate: string;
  releaseNotesUrl: string;
  source: "github" | "fallback";
}

export const GITHUB_REPO_URL = "https://github.com/siyaskc/NetGit";
export const GITHUB_LATEST_API_URL =
  "https://api.github.com/repos/siyaskc/NetGit/releases/latest";
export const DEVELOPER_PORTFOLIO_URL = "https://siyas.vercel.app/";

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: "v2.0.0",
  releaseName: "NetGit 2.0.0",
  installerName: "NetGit-Setup-v2.0.exe",
  installerUrl:
    "https://github.com/siyaskc/NetGit/releases/latest/download/NetGit-Setup-v2.0.exe",
  installerSize: "21.5 MB",
  installerBytes: 22492669,
  portableName: "netgit.exe",
  portableUrl:
    "https://github.com/siyaskc/NetGit/releases/latest/download/netgit.exe",
  portableSize: "19.7 MB",
  portableBytes: 20677647,
  checksumUrl:
    "https://github.com/siyaskc/NetGit/releases/latest/download/SHA256SUMS.txt",
  publishedAt: "2026-12-05T05:56:21Z",
  formattedDate: "Dec 5, 2026",
  releaseNotesUrl: "https://github.com/siyaskc/NetGit/releases/latest",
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

export function formatBytesToMB(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "21.0 MB";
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
        /\.exe$/i.test(asset.name) &&
        asset.name !== installerAsset?.name
    );

  const checksumAsset = assets.find((asset) =>
    /sha256|checksum/i.test(asset.name)
  );

  const version = payload.tag_name?.trim() || FALLBACK_RELEASE.version;

  return {
    version,
    releaseName: payload.name?.trim() || `NetGit ${version}`,
    installerName: installerAsset?.name || FALLBACK_RELEASE.installerName,
    installerUrl:
      installerAsset?.browser_download_url || FALLBACK_RELEASE.installerUrl,
    installerSize: installerAsset
      ? formatBytesToMB(installerAsset.size)
      : FALLBACK_RELEASE.installerSize,
    installerBytes: installerAsset?.size ?? FALLBACK_RELEASE.installerBytes,
    portableName: portableAsset?.name || FALLBACK_RELEASE.portableName,
    portableUrl:
      portableAsset?.browser_download_url || FALLBACK_RELEASE.portableUrl,
    portableSize: portableAsset
      ? formatBytesToMB(portableAsset.size)
      : FALLBACK_RELEASE.portableSize,
    portableBytes: portableAsset?.size ?? FALLBACK_RELEASE.portableBytes,
    checksumUrl:
      checksumAsset?.browser_download_url || FALLBACK_RELEASE.checksumUrl,
    publishedAt: payload.published_at || FALLBACK_RELEASE.publishedAt,
    formattedDate: formatReleaseDate(payload.published_at),
    releaseNotesUrl: payload.html_url || FALLBACK_RELEASE.releaseNotesUrl,
    source: "github",
  };
}
