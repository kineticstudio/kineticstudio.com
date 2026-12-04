#!/usr/bin/env node
/* Checks a handoff guide in Chrome, Safari's engine and Firefox, phone to desktop.

     node scripts/guide-check.mjs <address of the guide> [--shots <folder>]

   Nothing wider than the screen, every side link lands on its part, tabs switch, copy buttons copy, the film plays, no
   errors, every outside link answers, and the page is hidden from search. --shots saves the whole page at 2 sizes to
   look at. Exits 1 when something's wrong. A 404 on a private GitHub repo is listed, not failed: check the address. */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { playwright } from "./playwright.mjs";

const pw = playwright("chromium", "webkit", "firefox");
const argv = process.argv.slice(2), i = argv.indexOf("--shots"), shots = i >= 0 ? argv.splice(i, 2)[1] : "";
const [url] = argv;
if (!url) { console.error("node scripts/guide-check.mjs <address>"); process.exit(1); }
if (shots) mkdirSync(shots, { recursive: true });
const bad = [], note = [], links = new Set();

for (const engine of ["chromium", "webkit", "firefox"]) {
  const browser = await pw[engine].launch();
  for (const [w, h] of [[375, 667], [412, 915], [820, 1180], [1024, 768], [1440, 900], [1920, 1080]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } }), page = await ctx.newPage(), at = `${engine} ${w}`;
    if (engine === "chromium") await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
    page.on("pageerror", (e) => !/cloudflareinsights/.test(e.message) && bad.push(`${at}: ${e.message}`));
    page.on("response", (r) => r.status() >= 400 && !/cloudflareinsights/.test(r.url()) && bad.push(`${at}: ${r.status()} ${r.url()}`));
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(900);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) bad.push(`${at}: ${over}px wider than the screen`);
    const film = await page.evaluate(() => { const v = document.querySelector("video[data-film]"); return v ? v.getBoundingClientRect().top < innerHeight * 0.8 ? v.paused : false : false; });
    if (film) note.push(`${at}: the film isn't playing yet`);
    const wide = w >= 1024, ids = await page.evaluate(() => [...document.querySelectorAll(".g-sec")].map((s) => s.id));
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });
    for (const id of ids) {
      if (wide) await page.click(`.g-rail a[data-for="${id}"]`);
      else {
        await page.evaluate((x) => { const j = document.querySelector("[data-jump]"); j.open = true; j.querySelector(`a[data-for="${x}"]`).click(); }, id);
      }
      await page.waitForTimeout(150);
      const r = await page.evaluate((x) => ({ top: Math.round(document.getElementById(x).getBoundingClientRect().top), end: innerHeight + scrollY >= document.documentElement.scrollHeight - 4, now: document.querySelector(".g-rail [aria-current]")?.dataset.for }), id);
      if (Math.abs(r.top - 96) > 4 && !r.end) bad.push(`${at}: #${id} lands at ${r.top}px`);
      if (wide && r.now !== id && !r.end) bad.push(`${at}: on #${id} the side links say ${r.now}`);
    }
    for (const tab of await page.$$("[role=tab]")) {
      await tab.click();
      const ok = await tab.evaluate((t) => getComputedStyle(document.getElementById(t.getAttribute("aria-controls"))).visibility === "visible");
      if (!ok) bad.push(`${at}: the tab ${await tab.textContent()} doesn't open`);
    }
    if (engine === "chromium" && w === 1440) {
      for (const b of await page.$$("[data-copy]")) {
        await b.click();
        const same = (await page.evaluate(() => navigator.clipboard.readText())) === (await b.getAttribute("data-copy"));
        if (!same) bad.push(`${at}: a copy button copies the wrong thing`);
      }
      for (const href of await page.$$eval("main a[href^=http]", (a) => a.map((x) => x.href))) links.add(href);
      const robots = await page.$eval("meta[name=robots]", (m) => m.content).catch(() => "");
      if (!/noindex/.test(robots)) bad.push("not hidden from search");
      const words = await page.evaluate(() => document.querySelector("main").innerText);
      if (words.includes("—")) bad.push("there's an em dash");
      if (/\b(sk-ant-|sk_live|sk-proj-|ghp_|github_pat_|xox[bp]-|AIza|eyJhbGci)/.test(words)) bad.push("that looks like a real key on the page");
    }
    if (shots && ((engine === "chromium" && w === 1440) || (engine === "webkit" && w === 412))) {
      await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("is-in")));
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(1200);
      await page.screenshot({ path: join(shots, `${engine}-${w}.png`), fullPage: true });
    }
    await ctx.close();
  }
  await browser.close();
}
for (const href of links) {
  const code = await fetch(href, { redirect: "follow", signal: AbortSignal.timeout(15000) }).then((r) => r.status).catch(() => 0);
  if (code === 404 && /github\.com/.test(href)) note.push(`${href} is private or wrong (404 signed out)`);
  else if (code === 0 || code >= 400) bad.push(`${code || "no answer"}: ${href}`);
}
for (const n of new Set(note)) console.log(`- ${n}`);
for (const b of new Set(bad)) console.log(`! ${b}`);
console.log(bad.length ? `\n${new Set(bad).size} to fix` : `\nAll good: 3 browsers, 6 sizes, ${links.size} outside links`);
process.exit(bad.length ? 1 : 0);
