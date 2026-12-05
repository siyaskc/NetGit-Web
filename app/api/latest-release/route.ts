import { NextResponse } from "next/server";
import {
  FALLBACK_RELEASE,
  GITHUB_LATEST_API_URL,
  normalizeGitHubRelease,
  type GitHubReleasePayload,
  type ReleaseInfo,
} from "@/lib/release";

const CACHE_TTL_MS = 5 * 60 * 1000;

let cachedRelease: { data: ReleaseInfo; expiresAt: number } | null = null;

export async function GET() {
  const now = Date.now();
  if (cachedRelease && now < cachedRelease.expiresAt) {
    return NextResponse.json(cachedRelease.data, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
      },
    });
  }

  try {
    const response = await fetch(GITHUB_LATEST_API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "NetGit-Web-Portal",
      },
      signal: AbortSignal.timeout(4500),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const payload = (await response.json()) as GitHubReleasePayload;
    const normalized = normalizeGitHubRelease(payload);

    cachedRelease = {
      data: normalized,
      expiresAt: now + CACHE_TTL_MS,
    };

    return NextResponse.json(normalized, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
      },
    });
  } catch {
    return NextResponse.json(FALLBACK_RELEASE, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  }
}
