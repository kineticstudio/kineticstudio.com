/* Playwright, from whichever Kinetic project on this Mac has it (or PLAYWRIGHT, a folder with it in node_modules), with
   the browsers asked for really installed: projects pin different versions, and each version has its own browsers. */
import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";

export function playwright(...engines) {
  const root = join(homedir(), "Developer/kinetic");
  const places = [process.env.PLAYWRIGHT, process.cwd(), ...(existsSync(root) ? readdirSync(root).map((d) => join(root, d)) : [])].filter(Boolean);
  for (const p of places) {
    if (!existsSync(join(p, "node_modules/playwright/package.json"))) continue;
    try {
      const pw = createRequire(join(p, "x.js"))("playwright");
      if (engines.every((e) => existsSync(pw[e].executablePath()))) return pw;
    } catch {}
  }
  console.error(`No playwright with ${engines.join(", ")} on this Mac. In any folder: npm i playwright && npx playwright install ${engines.join(" ")}, then run this with PLAYWRIGHT=<that folder>.`);
  process.exit(1);
}
