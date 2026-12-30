// Reads release data for the projects from the GitHub API and writes src/data/github.json.
// Runs before every build. When GitHub can't be reached, or a repository is not public yet,
// the data already in the file is kept, so the build never depends on the network.
//
// With --news <address> it writes nothing: it compares the versions on GitHub with those the site is
// showing (its versions.json) and says whether there is something new. The deploy workflow asks
// every hour, and builds the site again only when there is.
import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { SITE_REPO, USER, allReleases, api as request, hosted, hostedVersion } from './hosted.mjs';

// project slug → repository name
const REPOS = {
  orbit: 'Orbit',
  pulse: 'Pulse',
  prism: 'Prism',
  argus: 'Argus',
  cove: 'Cove',
  inlay: 'Inlay',
};
const OUT = new URL('../src/data/github.json', import.meta.url);

// Optional: in CI a token raises the rate limit. It is never written anywhere.
const token = process.env.GITHUB_TOKEN;
const api = async (path) => (await request(path, token)).json();

async function repoData(name) {
  const repo = await api(`/repos/${USER}/${name}`);
  const releases = (await allReleases(`${USER}/${name}`, token)).filter((r) => !r.draft);
  return { url: repo.html_url, ...describe(releases, repo.license?.spdx_id) };
}

// A program whose code is not public: its releases are among those of this site's repository.
function hostedData(slug, all) {
  const releases = all.filter((r) => !r.draft && hostedVersion(slug, r.tag_name)).map((r) => ({ ...r, tag_name: `v${hostedVersion(slug, r.tag_name)}` }));
  if (!releases.length) throw new Error('no release yet');
  return { url: `https://github.com/${SITE_REPO}`, releasesUrl: `https://github.com/${SITE_REPO}/releases?q=${slug}&expanded=true`, ...describe(releases) };
}

function describe(releases, license) {
  // Like GitHub's "latest release": the newest one that is not a prerelease.
  const latest = releases
    .filter((r) => !r.prerelease)
    .sort((a, b) => b.published_at.localeCompare(a.published_at))[0];
  return {
    license: license && license !== 'NOASSERTION' ? license : null,
    releaseCount: releases.length,
    firstRelease: releases.map((r) => r.published_at).sort()[0] ?? null,
    latest: latest
      ? {
          tag: latest.tag_name,
          name: latest.name,
          date: latest.published_at,
          url: latest.html_url,
          assets: latest.assets.map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url })),
        }
      : null,
  };
}

let previous = {};
try {
  previous = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  // first run: nothing to keep
}

const out = { fetchedAt: new Date().toISOString(), user: previous.user ?? null, repos: { ...previous.repos } };
const failed = [];

try {
  const user = await api(`/users/${USER}`);
  out.user = { publicRepos: user.public_repos };
} catch (e) {
  failed.push(`user (${e.message})`);
}

for (const [slug, name] of Object.entries(REPOS)) {
  try {
    out.repos[slug] = await repoData(name);
  } catch (e) {
    failed.push(`${name} (${e.message})`);
  }
}

let ofTheSite = null;
try {
  ofTheSite = await allReleases(SITE_REPO, token);
} catch (e) {
  failed.push(`the releases of the site (${e.message})`);
}
for (const slug of Object.keys(hosted)) {
  try {
    if (ofTheSite) out.repos[slug] = hostedData(slug, ofTheSite);
  } catch (e) {
    failed.push(`${slug} (${e.message})`);
  }
}

const news = process.argv.indexOf('--news');
if (news > 0) {
  const now = Object.fromEntries(Object.entries(out.repos).map(([slug, r]) => [slug, r.latest?.tag ?? null]));
  let shown = null;
  try {
    shown = await (await fetch(process.argv[news + 1], { signal: AbortSignal.timeout(15000) })).json();
  } catch {
    // the site does not say yet what it shows: build it
  }
  // What could not be read is not news: it would be the version of the last commit, and the site has a newer one.
  const unread = new Set(failed.map((f) => f.split(' (')[0].toLowerCase()));
  const changed = !shown ? ['everything'] : Object.keys(now).filter((slug) => !unread.has(slug) && !(slug in hosted && !ofTheSite) && now[slug] !== shown[slug]);
  if (failed.length) console.warn(`[github] could not read: ${failed.join(', ')}`);
  console.log(changed.length ? `[github] news: ${changed.map((s) => `${s} ${shown?.[s] ?? '-'} → ${now[s] ?? '-'}`).join(', ')}` : '[github] the site is up to date');
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `build=${changed.length > 0}\n`);
  process.exit(0);
}

if (failed.length) console.warn(`[github] kept the previous data for: ${failed.join(', ')}`);
if (failed.length >= Object.keys(REPOS).length + 2) {
  console.warn('[github] nothing could be read, src/data/github.json left as it is');
} else {
  await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log('[github] src/data/github.json updated');
}
