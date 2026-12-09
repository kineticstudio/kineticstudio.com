/* A client's handoff guide: one file per client in this folder, named for the client, makes
   kineticstudio.com/guides/<file name>/ (src/pages/guides/[client].astro). Files starting with _ are skipped.
   How to make one, start to finish: the kinetic-contracts skill, references/handoff-guides.md.

   In any `lead` or `body`: `code` goes between backticks, and a link is [words](https://address). */

export type Step = {
  title: string;
  body?: string;
  /** Makes the title a link. */
  href?: string;
  /** Puts a copy button on the row, copying this. Names of keys only, never a key. */
  copy?: string;
};

export type Block =
  /** Rows of a title and a line. `ordered` when they're done in that order. */
  | { kind: "steps"; ordered?: boolean; items: Step[] }
  /** The same thing done a few ways, like 3 kinds of page. */
  | { kind: "tabs"; label: string; tabs: { id: string; label: string; steps: Step[] }[] }
  /** Something to paste somewhere else, with a copy button. */
  | { kind: "prompt"; title: string; text: string; button?: string }
  /** Real lines from the site, set large, each with where it's from. */
  | { kind: "lines"; items: { label: string; text: string; lang?: string }[] }
  /** A screenshot of the tool, at its real size in pixels, with a short line under it. */
  | { kind: "shot"; src: string; width: number; height: number; alt: string; caption?: string };

export type Section = {
  /** Its anchor: guides/<client>/#id. Don't change one after the guide is sent. */
  id: string;
  /** Its name in the side links. */
  nav: string;
  title: string;
  /** Who does this, and where: "Anyone, in Sanity". */
  who?: string;
  lead?: string;
  blocks: Block[];
};

export type Guide = {
  client: string;
  /** The page's headline, and its name in a tab or an unfurl. */
  heading: string;
  lead: string;
  /** The client's wordmark, any image with a clear ground; it's drawn in the page's text colour. */
  wordmark: { src: string; width: number; height: number };
  /** Their homepage, from `node scripts/guide-film.mjs`. Leave `src` and `small` out to show the still. */
  film: { src?: string; small?: string; poster: string; width: number; height: number; alt: string };
  sections: Section[];
};
