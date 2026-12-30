// Copies the releases of the programs whose code is not public (scripts/hosted.mjs) from their private
// repositories to the one of this site, where everybody can download them. It copies only what is
// missing, so it can be run at any time:
//   npm run releases                 says what is missing and checks it, and publishes nothing
//   npm run releases -- --publish    copies it, then has the site built again
// The deploy workflow runs it every hour, when the secret RELEASES_TOKEN is there: a token that can
// only read the private repositories. On a computer it uses the account of the GitHub CLI.
//
// A release is copied as it is: installer, .zip and notes. It is refused when a file or the notes
// name a folder of the computer it was made on.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { inflateRawSync } from 'node:zlib';
import { SITE_REPO, allReleases, api, compareVersions, hosted, hostedVersion } from './hosted.mjs';

const publish = process.argv.includes('--publish');
const ghToken = () => {
  try {
    return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
  } catch {
    throw new Error('no token: set RELEASES_TOKEN and SITE_TOKEN, or sign in with gh auth login');
  }
};
const readToken = process.env.RELEASES_TOKEN || ghToken();
const siteToken = process.env.SITE_TOKEN || ghToken();

// C:\Users\…, D:\Projects\…, and the same with single or double slashes: a program has no reason to name
// them. "anna" is nobody: it is the user in the screens the installers are tried on.
const localPath = /[A-Za-z]:[\\/]{1,2}(?:Users|Utenti|Progetti|Projects|Documents and Settings)[\\/]{1,2}(?!anna[\\/])[^\\/\0"<>|]{1,60}/i;

/** The files inside a .zip, unpacked. */
function* unzip(zip) {
  let at = zip.lastIndexOf('PK\x05\x06', undefined, 'latin1');
  if (at < 0) throw new Error('not a .zip');
  const count = zip.readUInt16LE(at + 10);
  at = zip.readUInt32LE(at + 16);
  for (let i = 0; i < count; i++) {
    const [method, packed, nameLength, extra, comment, local] = [zip.readUInt16LE(at + 10), zip.readUInt32LE(at + 20), zip.readUInt16LE(at + 28), zip.readUInt16LE(at + 30), zip.readUInt16LE(at + 32), zip.readUInt32LE(at + 42)];
    const name = zip.toString('utf8', at + 46, at + 46 + nameLength);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const bytes = zip.subarray(start, start + packed);
    if (method !== 0 && method !== 8) throw new Error(`${name}: packed in a way this script does not read`);
    yield { name, bytes: method === 8 ? inflateRawSync(bytes) : bytes };
    at += 46 + nameLength + extra + comment;
  }
}

/** A folder of a computer written in a file, as plain text or as Windows writes it (UTF-16), or null. */
function findLocalPath(name, bytes) {
  if (name.endsWith('.zip')) {
    for (const file of unzip(bytes)) {
      const found = findLocalPath(file.name, file.bytes);
      if (found) return `${file.name}: ${found}`;
    }
    return null;
  }
  const texts = [bytes.toString('latin1'), bytes.toString('utf16le'), bytes.subarray(1).toString('utf16le')];
  return texts.map((t) => t.match(localPath)?.[0]).find(Boolean) ?? null;
}

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const there = await allReleases(SITE_REPO, siteToken);
let copied = 0;
let refused = 0;

for (const [slug, { repo, from }] of Object.entries(hosted)) {
  const offered = new Set(there.filter((r) => !r.draft).map((r) => hostedVersion(slug, r.tag_name)));
  const missing = (await allReleases(repo, readToken))
    .filter((r) => !r.draft && !r.prerelease)
    .map((r) => ({ release: r, version: r.tag_name.replace(/^v/, '') }))
    .filter(({ version }) => /^\d+(\.\d+)*$/.test(version) && compareVersions(version, from) >= 0 && !offered.has(version))
    .sort((a, b) => compareVersions(a.version, b.version)); // the newest last, so that it is also the last published
  if (!missing.length) console.log(`[releases] ${slug}: nothing to copy (from ${from} on)`);

  for (const { release, version } of missing) {
    const tag = `${slug}-${version}`;
    try {
      const wanted = release.assets.filter((a) => a.name === `${slug}-${version}-setup.exe` || a.name === `${slug}-${version}.zip`);
      if (!wanted.some((a) => a.name.endsWith('-setup.exe'))) throw new Error('it has no installer');
      const inNotes = release.body?.match(localPath)?.[0];
      if (inNotes) throw new Error(`the notes name a folder of a computer (${inNotes})`);
      const files = await Promise.all(
        wanted.map(async (a) => ({ name: a.name, bytes: Buffer.from(await (await api(a.url, readToken, { headers: { Accept: 'application/octet-stream' } })).arrayBuffer()), size: a.size })),
      );
      for (const f of files) {
        if (f.bytes.length !== f.size) throw new Error(`${f.name} came ${f.bytes.length} bytes long instead of ${f.size}`);
        const found = findLocalPath(f.name, f.bytes);
        if (found) throw new Error(`${f.name} names a folder of a computer (${found})`);
      }
      if (!publish) {
        console.log(`[releases] ${tag}: ready to copy (${files.map((f) => f.name).join(', ')})`);
        continue;
      }
      // A draft left by a run that stopped half way goes, and a new one is published only when it is whole.
      for (const old of there.filter((r) => r.draft && r.tag_name === tag)) await api(`/repos/${SITE_REPO}/releases/${old.id}`, siteToken, { method: 'DELETE' });
      const draft = await (
        await api(`/repos/${SITE_REPO}/releases`, siteToken, {
          method: 'POST',
          body: JSON.stringify({ tag_name: tag, target_commitish: 'main', name: release.name || tag, body: release.body ?? '', draft: true }),
        })
      ).json();
      for (const f of files) {
        const sent = await (
          await api(`${draft.upload_url.replace(/\{.*$/, '')}?name=${encodeURIComponent(f.name)}`, siteToken, { method: 'POST', body: f.bytes, headers: { 'Content-Type': 'application/octet-stream' } })
        ).json();
        if (sent.size !== f.size || (sent.digest && sent.digest !== `sha256:${sha256(f.bytes)}`)) throw new Error(`${f.name} did not arrive whole`);
      }
      await api(`/repos/${SITE_REPO}/releases/${draft.id}`, siteToken, { method: 'PATCH', body: JSON.stringify({ draft: false }) });
      console.log(`[releases] ${tag}: published`);
      copied++;
    } catch (e) {
      console.error(`[releases] ${tag}: not copied, ${e.message}`);
      refused++;
    }
  }
}

// On a computer the site is asked to build itself again; in the workflow the build comes right after.
if (copied && !process.env.GITHUB_ACTIONS) {
  await api(`/repos/${SITE_REPO}/actions/workflows/deploy.yml/dispatches`, siteToken, { method: 'POST', body: JSON.stringify({ ref: 'main' }) });
  console.log('[releases] the site is being built again');
}
if (refused) process.exitCode = 1;
