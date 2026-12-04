# kineticstudio.com

Kinetic Studio's own website, built the way every Kinetic site is now built:
**Astro**, on **Lumos for Astro**, edited visually in the **Kinetic Studio
editor**, hosted on **Cloudflare**. It is also the first site on that setup,
so it doubles as the reference for client builds.

**It is live on kineticstudio.com** (since Oct 25, 2026). Pushing `main`
deploys it; work happens on `redesign-2026` and is fast-forwarded into `main`.

```bash
npm install
npm run dev      # the site at http://localhost:8758
npm run edit     # the visual editor at http://localhost:4351/studio
npm run build    # production build into dist/
npm run preview  # serve dist/ exactly as it will be hosted
npm run check    # Astro's type check
```

The editor needs its own folder beside this one,
`~/Developer/kinetic/kinetic-site-editor`, built once (its `KINETIC.md` has the
three commands). In the Kinetic Creative Studio, this site is the **Kinetic
Studio** project and its **Website** stage opens the same editor.

---

## The pieces, and what each one does

| Piece | Owns | Think of it as |
| --- | --- | --- |
| **Astro** | Turning components into plain HTML | The page builder |
| **Lumos for Astro** | The base system: tokens, Section, Grid, Button, type | The house style kit |
| **Kinetic Studio editor** | Editing pages and components visually, then publishing | Webflow's Designer |
| **Cloudflare** | Serving the built files | The storefront |

There is no CMS. The words, videos and links live in the page files, and the
editor edits those files directly, so what you change is exactly what ships.
Publishing from the editor commits to GitHub, and Cloudflare rebuilds from
that commit.

## The 2026 redesign (branch `redesign-2026`)

Started 2026-10-23. Dark, in the same 2026 language as the proposals and
briefs (kinetic-contracts): **Panell Condensed** for display and headings,
**PP Neue Montreal** for text and labels, ink
`#0d0d0d`, sage `#d9e2d2`, lime `#a8ff66`, and the brand-2026 striped mark
and italic KINETIC lockup (`src/assets/brand`).

| Page | What it is |
| --- | --- |
| `/` | Homepage direction one, **Portal**: work plays inside the mark's five lines (they load straight, then bend), scroll pushes through the gap between the last two arcs into a field of work flying past in 3D, then the selected work grid |
| `/directions/lines` | Direction two, **Lines**: the lockup builds itself (lines rise, bend into the mark, KINETIC slides out, the STUDIO pill draws), then rides up into the nav |
| `/directions/focus` | Direction three, **Focus**: one centred column, only the piece at the centre is sharp and playing; Catalog view maps every project as a tree |
| `/work` | Every project, with a floating filter (industry, discipline) and Grid / List views; list rows show a loop that follows the pointer |
| `/work/<slug>` | Case studies for the projects with `case: true` in `src/data/work.js` |
| `/about` | Hunter, the human + AI split, services, the studio tool, awards, clients |
| `/contact` | A four-step brief (what, when, budget, details) that opens a ready email |
| `/playground` | Experiments as a draggable barrel or a grid; live ones open on `/playground/<slug>` with a Params panel, clips open in place |
| `/lab/<slug>` | One experiment with no site chrome, for building it (`?bare` hides the panel too) |

A switcher pill on the three homepage directions flips between them; it is
for review and comes out once one is chosen.

**Content lives in `src/data`:** `work.js` (projects, clients, stats,
awards), `experiments.js` (the Playground) and `media.json` (generated).
**Media:** `scripts/media.config.mjs` lists every loop and where it is cut
from (Hunter's Twitter folder in iCloud, the swimlanes design's loops, the
Webflow mirror's hover videos); `node scripts/build-media.mjs [id ...]` cuts
them into `public/media`. Live experiments are recorded by
`node scripts/capture-experiments.mjs` (dev server running) and then cut the
same way as `exp-<slug>`.

**Experiments** follow `src/experiments/README.md`: each exports `params` in
the Creative Studio's ks-params shape and `mount(host, values, ctx)`, so a
studio prototype ports over. The panel is `src/scripts/params.js`; the
values live in the URL hash, so Copy link shares a tuned state.

**Hidden bits:** S toggles UI sound (synthesized, off by default, also the
bars in the nav), G flips a Work or Playground view, P hides the Params panel,
R randomizes it, number keys answer the contact steps, the footer address
copies itself, the console says hello, and clicking the Lines logo replays it.

## How the site is laid out

```
src/
  pages/index.astro           the homepage: composes the components below
  layouts/BaseLayout.astro    the page shell: <head>, the nav, the page
  components/content/         Kinetic's own blocks: WorkCard, KineticLogo, AwardsLaurels, ClientWall, Statement
  components/section/         HeroPortal, HeroLines, WorkFocus, WorkIndex, CaseStudy, AboutStudio, ContactFlow, Playground, ExperimentStage
  components/global/          Nav, Footer, DirectionSwitch (review only)
  data/                       work.js, experiments.js, media.json (generated)
  experiments/                one file per live Playground experiment
  scripts/                    site.js (loops, reveals, sound, keys), params.js, mark.js
  components/...              everything else is Lumos, used as is
  styles/base.css             the tokens: colours, fonts, spacing, radii
  consts.ts                   site name, description, URL, contact email
  assets/fonts/               Panell Condensed Medium and PP Neue Montreal Regular + Medium (licensed;
                              from ~/Developer/kinetic/kinetic-brand), Neue Montreal Mono (not licensed, unused)
  assets/brand/               the 2026 mark, lockup and Studio lockup
LUMOS.md                      the rules for writing components (read before adding one)
.agents/skills/               Lumos's own skills, including lumos-upgrade-version
wrangler.jsonc                the Cloudflare hosting config
```

Two Lumos rules worth knowing before touching a component:

- **A Section's padding props are utilities, and utilities beat component CSS.**
  That is why the hero's padding lives on its inner layout, not on the section.
- **Lumos lives in this repo**, copied in rather than installed. Updating it is
  the `lumos-upgrade-version` skill, which merges a new Lumos release into
  these files.

## Client handoff guides

`/guides/<client>/` is the page a client gets when their site wraps: how to change and add pages, and where everything
is. Planned's is the first (`/guides/planned/`). Unlisted: out of the nav, the sitemap and search.

- One file per client in `src/data/guides/`; `types.ts` says what a file holds, `_template.ts` is the one to copy. The
  page (`src/pages/guides/[client].astro`) and its parts (`src/components/guide/`) are the same for everyone.
- `node scripts/guide-film.mjs <client> <https://their-site.com> --wordmark <their logo>` films their homepage as a loop
  and prints the 2 lines to paste in. A homepage that doesn't move gets a still.
- `node scripts/guide-check.mjs <address>` tests it in 3 browsers at 6 sizes. Run it on the build, and again once live.
- The whole process (what goes in, where the facts come from, how it's sent) is in the `kinetic-contracts` skill,
  `references/handoff-guides.md`.

## Hosting

**Cloudflare builds this repo, and `main` is the live site.** Every push to
`main` rebuilds and deploys kineticstudio.com and www.kineticstudio.com (both
custom domains on the Worker `kineticstudio-com`, account 9385…1120) in about
two minutes. Build command `npm run build` (its `prebuild` makes the WebP
copies of the stills), deploy command `npx wrangler deploy`, `NODE_VERSION=24`.
The Webflow records removed on Oct 25 are saved in `.webflow-dns-backup.json`
(on branch `transfer/2026-11-04/laptop-wip`) for a rollback.

The usual ship, after `npx astro build` passes:

```bash
git push origin redesign-2026
git checkout main && git merge --ff-only redesign-2026 && git push origin main
git checkout redesign-2026
# then, in ../kinetic-creative-studio: node scripts/sync-kinetic-site.mjs
```

`public/_headers` sets the caching (hashed build files a year, stills and media
a day), HSTS, and the locked-down CSP on the client-site copies in `/sites`.

## Picking this up on another Mac

1. `git clone git@github.com:kineticstudio/kineticstudio.com.git ~/Developer/kinetic/kineticstudio`,
   `git checkout redesign-2026`, `npm install`.
2. Fonts are committed here (the site needs them to build). The brand kit
   (`kineticstudio/kinetic-brand`, private) keeps them out of git: copy the
   `.woff2` files into its `fonts/` from iCloud `💻 Kinetic/kinetic/Fonts`.
3. Scripts that film or record (`og-video.mjs`, `record-card-loops.mjs`,
   `card-loop-check.mjs`, `phone-loops.mjs`) need ffmpeg and playwright-core
   (they look in `~/Developer/kinetic/creative-studio-supercut/node_modules`,
   or set `PLAYWRIGHT_CORE`). `og-video.mjs` needs `npm run dev` on 8758.
4. The Creative Studio mirror: `../kinetic-creative-studio`, then
   `node scripts/sync-kinetic-site.mjs` after each ship.
5. Nothing else lives outside the repo. The phone/desktop lab scripts used for
   the Oct 30 performance pass were scratch files and are gone; the numbers are
   in the commit messages from Oct 30 to 31.

## Where things stand (Nov 6, 2026)

- **Performance pass** (Oct 30 to 31): light WebP stills, deferred 3D, caching
  headers, and a stripped-down site for phones and tablets (`src/scripts/lite.js`:
  plain scrolling work list with the column parallax, phone-size loops for every
  homepage work, flat laurels, drawn pills, stills on the Playground globe).
- **Every homepage work has a resting loop** (`src/data/card-loops.json`, 20),
  with phone cuts (`*-phone.mp4`). A new tile needs its card to pass
  `card-loop-check.mjs`, then `record-card-loops.mjs <slug>` and `phone-loops.mjs`.
- **OG preview** (Nov 3): Wispr Flow and Anthropic centred; re-filming it means
  bumping `OG_VERSION` in `src/components/utility/BaseHead.astro`.
- **Contact**: "The project" is a rounded box (Nov 3).

The earlier version of this rebuild (Astro, Sanity, Netlify) is still at
<https://kineticstudio-com.netlify.app>, with no git connection. The
pre-Lumos code is tagged `pre-lumos-2026-10-17`.

## Open items

- **Fonts are licensed** (Oct 30, 2026): Panell Condensed Medium from Displaay
  (Desktop + Print and Web, up to 3 people) and PP Neue Montreal Regular and
  Medium v3.0 from Pangram Pangram (1 workstation, web up to 10k pageviews a
  month). Files, licence and invoice: iCloud `💻 Kinetic/kinetic/Fonts`. The 3D
  work cards carry the same licensed files in `public/cards/*/*-card-src/fonts/ks`.
  Neue Montreal Mono was never licensed: nothing on the site uses it. Panell in
  video (the OG video, launch films) is Displaay's separate Video usage.
- **Cloudflare dashboard items** (Hunter's to do; the API token here only reads
  analytics): kineticstudio.com and www both serve the site with no redirect
  (canonical and sitemap say www), TLS 1.0 and 1.1 are still accepted, DNSSEC is
  off, and there's no DMARC record.
- Rre, S32 and Counsel Health loops are recorded; tiles added to `HOME` later
  need theirs.
- Pangram's licence terms on subsetting are unknown, so the full Neue Montreal
  Regular (77 KB) ships; ask them if it should be trimmed.
- kinetic-contracts (now the Creative Studio's contracts-and-proposals) still
  has the trial Panell and the unlicensed Mono.
