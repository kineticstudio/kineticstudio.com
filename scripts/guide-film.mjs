#!/usr/bin/env node
/* The client's homepage, filmed for their handoff guide (src/pages/guides/[client].astro).

     node scripts/guide-film.mjs <client> <https://their-site.com> [--wordmark <image file or address>]
                                 [--hide "<css selector>"] [--seconds 22] [--still]

   Writes public/images/guides/<client>/: home.mp4, home-800.mp4 for phones, their first frame (home.webp and
   home-800.webp), and wordmark.webp. It prints the `wordmark` and `film` lines to paste into src/data/guides/<client>.ts.

   It films on the page's own clock, stepped one frame at a time, so nothing drops; then it finds the 2 frames that match
   best and cuts the loop there. A homepage that doesn't move, or has no clean loop, gets the still alone. CSS
   animations run on the real clock, not this one: if a hero moves in CSS, look at the film before using it.
   --hide takes a cookie banner or a chat bubble off first. Needs ffmpeg and playwright (playwright.mjs finds it). */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { playwright } from "./playwright.mjs";

const { chromium } = playwright("chromium");
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(`--${name}`); return i < 0 ? undefined : argv.splice(i, 2)[1]; };
const flag = (name) => { const i = argv.indexOf(`--${name}`); return i >= 0 && !!argv.splice(i, 1); };
const wordmark = opt("wordmark"), hide = opt("hide"), seconds = Number(opt("seconds") ?? 22), stillOnly = flag("still");
const [client, url] = argv;
if (!client || !/^https?:/.test(url ?? "")) { console.error("node scripts/guide-film.mjs <client> <https://their-site.com>"); process.exit(1); }

const W = 1440, H = 860, FPS = 30, MIN = 6; // MIN: the shortest loop, in seconds
const out = join("public/images/guides", client), tmp = mkdtempSync(join(tmpdir(), "guide-film-"));
mkdirSync(out, { recursive: true });
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { maxBuffer: 1 << 30 });
const frame = (i) => join(tmp, `${String(i).padStart(5, "0")}.jpg`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.clock.install();
await page.goto(url, { waitUntil: "load" });
if (hide) await page.addStyleTag({ content: `${hide}{display:none!important}` });
await page.waitForTimeout(1500);
await page.clock.runFor(3000);
await page.waitForTimeout(500);
const total = stillOnly ? 1 : Math.round(seconds * FPS);
for (let i = 0; i < total; i++) {
  if (i) await page.clock.runFor(Math.round(((i + 1) * 1000) / FPS) - Math.round((i * 1000) / FPS));
  await page.screenshot({ path: frame(i), type: "jpeg", quality: 92 });
}

/* the loop: small grey copies of every frame, and the pair (a and b, with the frames after them) that differ least */
let start = 0, end = 0;
if (!stillOnly) {
  const w = 180, h = 108, n = w * h;
  const raw = ff("-framerate", String(FPS), "-i", join(tmp, "%05d.jpg"), "-vf", `scale=${w}:${h},format=gray`, "-f", "rawvideo", "-");
  const diff = (a, b) => { let s = 0; for (let k = 0; k < n; k++) s += Math.abs(raw[a * n + k] - raw[b * n + k]); return s / n; };
  let moving = 0;
  for (let i = 0; i < total - 10; i += 10) moving = Math.max(moving, diff(i, i + 10));
  let best = Infinity;
  if (moving > 0.15) {
    for (let a = 0; a < Math.min(90, total - MIN * FPS - 1); a += 2)
      for (let b = a + MIN * FPS; b < total - 1; b++) {
        // the longer loop wins a near tie: a short one that only looks alike can miss part of the film
        const d = diff(a, b) + diff(a + 1, b + 1) - (b - a) / total / 50;
        if (d < best) { best = d; start = a; end = b; }
      }
    if (diff(start, end) > 0.35) { console.log(`No clean loop in ${seconds}s (nearest frames differ by ${diff(start, end).toFixed(2)}). Still only; try --seconds ${seconds * 2}.`); end = 0; }
  } else console.log("The homepage doesn't move by itself, so it's a still.");
}

/* the colours: a JPEG is full range, a film isn't. Left unsaid, cream plays as pure white. */
const colour = "in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p";
const film = (name, size, crf) => ff("-framerate", String(FPS), "-start_number", String(start), "-i", join(tmp, "%05d.jpg"), "-frames:v", String(end - start),
  "-vf", `scale=${size}:${colour}`, "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", join(out, name));
for (const f of ["home.mp4", "home-800.mp4"]) rmSync(join(out, f), { force: true });
if (end) { film("home.mp4", `${W}:${H}`, 21); film("home-800.mp4", "800:478", 25); }
const webp = (file, width, height) => page.evaluate(async ([src, w, h]) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement("canvas"); c.width = w || img.naturalWidth; c.height = h || img.naturalHeight;
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return [c.toDataURL("image/webp", 0.88).split(",")[1], c.width, c.height];
}, [file, width, height]);
const data = (buf, type) => `data:${type};base64,${buf.toString("base64")}`;
await page.goto("about:blank");
for (const [name, w, h] of [["home.webp", W, H], ["home-800.webp", 800, 478]])
  writeFileSync(join(out, name), Buffer.from((await webp(data(readFileSync(frame(start)), "image/jpeg"), w, h))[0], "base64"));

let mark = "";
if (wordmark) {
  const buf = existsSync(wordmark) ? readFileSync(wordmark) : Buffer.from(await (await fetch(wordmark)).arrayBuffer());
  const type = /<svg/i.test(buf.subarray(0, 600).toString()) ? "image/svg+xml" : buf[0] === 0x89 ? "image/png" : "image/webp";
  const [b64, w, h] = await webp(data(buf, type), 0, 0);
  writeFileSync(join(out, "wordmark.webp"), Buffer.from(b64, "base64"));
  mark = `  wordmark: { src: \`\${IMG}/wordmark.webp\`, width: ${w}, height: ${h} },\n`;
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${out}${end ? `: a ${((end - start) / FPS).toFixed(1)}s loop` : ": a still"}\n\n${mark}  film: { ${end ? "src: `${IMG}/home.mp4`, small: `${IMG}/home-800.mp4`, " : ""}poster: \`\${IMG}/home.webp\`, width: ${W}, height: ${H}, alt: "${new URL(url).hostname.replace(/^www\./, "")}’s homepage" },`);
