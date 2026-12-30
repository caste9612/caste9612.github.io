// Release data read from GitHub at build time (see scripts/fetch-github.mjs).
import data from '../data/github.json';

export interface Asset {
  name: string;
  size: number;
  url: string;
}

export interface Release {
  tag: string;
  name: string | null;
  date: string;
  url: string;
  assets: Asset[];
}

export interface RepoInfo {
  url: string;
  /** where its releases are listed, when they are among those of other programs */
  releasesUrl?: string;
  license: string | null;
  releaseCount: number;
  firstRelease: string | null;
  latest: Release | null;
}

const repos = data.repos as Record<string, RepoInfo | undefined>;

export const publicRepos: number | null = data.user?.publicRepos ?? null;

export function repo(slug: string): RepoInfo {
  const info = repos[slug];
  if (!info) throw new Error(`No GitHub data for "${slug}": run npm run data`);
  return info;
}

/** Where the download button leads: to the latest release, or straight to the installer when the
    releases are in a repository with those of other programs, whose "latest" may be another's. */
export function downloadUrl(slug: string) {
  const { url, releasesUrl, latest } = repo(slug);
  if (!releasesUrl) return `${url}/releases/latest`;
  return latest?.assets.find((a) => a.name.endsWith('-setup.exe'))?.url ?? releasesUrl;
}

/** The page with all the releases of a program. */
export const releasesUrl = (slug: string) => repo(slug).releasesUrl ?? `${repo(slug).url}/releases`;

export const assetSize = (slug: string, pattern: RegExp) =>
  repo(slug).latest?.assets.find((a) => pattern.test(a.name))?.size ?? null;

/** The descriptive part of a release name: "Orbit v0.9.1 — Smooth layout motion" → "Smooth layout motion". */
export function releaseTitle(release: Release) {
  const match = release.name?.match(/\s[—–:-]\s(.+)$/);
  return match ? match[1].trim() : null;
}
