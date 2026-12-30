// The programs whose source code is not public. Their releases are made in private repositories, and
// the installers are offered from the releases of the repository of this site, where the tag says the
// program too: stilo-0.4.3, ledge-0.7.9 (scripts/releases.mjs copies them there).
export const USER = 'caste9612';
export const SITE_REPO = `${USER}/${USER}.github.io`;

export const hosted = {
  // slug → its private repository, and the first version to offer: the ones before were not made to be public
  stilo: { repo: `${USER}/Stilo`, from: '0.4.3' },
  ledge: { repo: `${USER}/Ledge`, from: '0.7.9' },
};

export const API = process.env.GITHUB_API ?? 'https://api.github.com';

export async function api(path, token, init = {}) {
  const url = path.startsWith('http') ? path : `${API}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': `${USER}-portfolio-build`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...init.headers,
    },
    signal: AbortSignal.timeout(120000),
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${new URL(url).pathname}`);
  return res;
}

/** Every release of a repository, whatever their number. */
export async function allReleases(repo, token) {
  const all = [];
  for (let page = 1; ; page++) {
    const some = await (await api(`/repos/${repo}/releases?per_page=100&page=${page}`, token)).json();
    all.push(...some);
    if (some.length < 100) return all;
  }
}

/** The version of a tag of the site's repository, for that program: "stilo-0.4.3" → "0.4.3". */
export const hostedVersion = (slug, tag) => (tag.startsWith(`${slug}-`) ? tag.slice(slug.length + 1) : null);

/** Compares two versions by number: 0.10.0 comes after 0.9.1. */
export function compareVersions(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
}
