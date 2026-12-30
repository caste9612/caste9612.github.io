# Personal portfolio

Static site in Astro 7: home page and one page per project, in English (`/`) and Italian (`/it/`).
No cookies, no tracking, no requests to external services: fonts are downloaded at build time and
served by the site.

## Commands

```bash
npm install
npm run dev            # development server on http://localhost:4321
npm run build          # refresh the GitHub data, then build into dist/
npm run build:offline  # build with the data already in src/data/github.json
npm run preview        # serve dist/ locally
npm run check          # type check
```

## Where things are

- `src/i18n/ui.ts`: interface texts in both languages.
- `src/data/site.ts`: name, contacts, About, experience, education, skills. The email address is
  stored as user and domain and only put together in the visitor's browser, after a click, to keep it
  away from the programs that collect addresses for spam.
- `src/data/projects.ts`: the projects: texts, features, requirements, stack, screenshots, the
  four boxes of the details section. The order of the array is the order on the site.
- `src/data/workshop.ts`: the page and the home section about the two programs written for the family
  company (CNC Monitor and Sterling). They are not public, so they have no download, release or licence.
- `src/data/github.json`: versions, dates, download sizes, release counts and licences, written by
  `scripts/fetch-github.mjs` before every build. If GitHub can't be reached, or a repository is not
  public, the data already in the file is kept. A `GITHUB_TOKEN` environment variable is optional.
- `scripts/hosted.mjs`: the programs whose source code is not public (Stilo, Ledge), marked `closed` in
  `projects.ts`: see Releases below.
- `src/assets/`: icons, screenshots and photo, optimised by Astro at build time.

## Releases

The site is built at every push, and within the hour when a project has a new release: every hour the
deploy workflow compares the versions on GitHub with those the site shows (`/versions.json`) and builds
it again only if one is newer.

Stilo and Ledge are developed in private repositories. Their installers are offered from the releases of
this repository, with the program in the tag (`stilo-0.4.3`). `scripts/releases.mjs` copies there what is
missing, and refuses files that name a folder of the computer they were made on:

```bash
npm run releases                # say what is missing and check it, without publishing
npm run releases -- --publish   # copy it, then have the site built again
```

The deploy workflow does the same every hour when the secret `RELEASES_TOKEN` is there: a fine-grained
token that can only read the contents of the private repositories.

## Screenshots

The screenshots show demo data, never personal or work data:

- Orbit: an isolated build on public repositories cloned to a drive letter (no user name in the paths),
  with real Claude Code chats and, for Activity, transcripts built from the real commits. The HTML
  documents shot is the one of its README, on a demo project.
- Inlay: the app's own preview mode on a demo vault.
- Stilo and Ledge: their off-screen capture mode on sample files and made-up windows; for Ledge the
  screen is put together from the bar and its panels, over a drawn wallpaper.
- Cove: a clone with only the built-in sounds and invented saved scenes, drawn off screen. The 3D scene is
  cut above the mix, which is already in the other shot.
- Prism: the screenshots of its README, from the simulated backend of its interface.
- Pulse: the screenshots of its README, drawn off screen with invented data (the public IP address is
  one reserved for documentation). Older versions in Pulse's history are real captures: don't use them.
- CNC Monitor and Sterling: copies of the two programs on invented machines, customers, parts and
  documents, never the ones in use in the company. Every invented name and part code was checked
  against the real data before use.

When a screenshot is replaced, check it for personal or work data before adding it.

## Preview images

When a page is shared (LinkedIn, chats), its preview image comes from `public/og/<page>-<lang>.jpg`,
1200 × 630. `scripts/og.mjs` draws them from the built site with the Chrome installed on the
computer: the top of each page, without menu and buttons, with the address of the site. Draw them
again when the look of the site, a project name or a tagline changes, or when a project is added
(add it to the list in the script too):

```bash
npm run build:offline && npm run og && npm run build:offline
```

## Logo

The logo is drawn in `brand/logo/` as SVG: the mark for dark and for light backgrounds, in one
colour, with heavier strokes for 32 px and below, on a black tile, and with the name (already turned
into outlines, so no font is needed). `brand/index.html`, opened in a browser, shows them together
with the colours, the typefaces and the mail signature, which it copies ready to be pasted into
Gmail or Outlook.

`scripts/brand.mjs` draws the other files from the SVGs: the PNGs in `brand/png/`, the icons of the
site (`public/favicon.svg`, `public/apple-touch-icon.png`) and the image of the mail signature
(`public/brand/signature.png`: mail programs load it from the site, so its address must not change).
Run it when a drawing changes:

```bash
npm run brand
```

The header has its own copy of the mark in `src/components/Header.astro`, coloured by the tokens of
the site.

## Colours

Every colour of the site is a token at the top of `src/styles/global.css`: pure black surfaces and
one colour, the Neptune blue of the planet of the home page, which is also the accent (buttons,
labels, corners) and the colour of the planet in the logo. The planet's surface and halo have tokens
of their own. The SVGs of the header and of the hero and the starfield read the same tokens. The
colour of each project comes from its icon (`color` in `src/data/projects.ts`).

## Publishing

The site is published on GitHub Pages at https://caste9612.github.io by the workflow in
`.github/workflows/deploy.yml`. It builds the site (GitHub data included) and deploys it:

- at every push to `main`;
- every night, so new releases of the projects show up without changes to this repository;
- on demand, from the Actions tab (Deploy → Run workflow) or with `gh workflow run deploy.yml`.

GitHub suspends scheduled workflows in repositories without commits for 60 days; if that happens, it
sends an email and the workflow can be enabled again from the Actions tab.

To use a custom domain later: set it in Settings → Pages, then change `site` in `astro.config.mjs`.
