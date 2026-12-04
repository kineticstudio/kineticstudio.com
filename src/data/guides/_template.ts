import type { Guide } from "./types.ts";

/* Start here: copy this to <client>.ts and replace every word. Keep only the parts the client's site really has, and
   check each line against their repo and their CMS. (_ keeps this file off the site.) */
const IMG = "/images/guides/CLIENT";

export default {
  client: "Client",
  heading: "Building pages on client.com",
  lead: "Every way to change or add a page, from a quick edit in Sanity to a brand new page in code.",
  // the next 2 lines are printed by scripts/guide-film.mjs
  wordmark: { src: `${IMG}/wordmark.webp`, width: 1000, height: 200 },
  film: { src: `${IMG}/home.mp4`, small: `${IMG}/home-800.mp4`, poster: `${IMG}/home.webp`, width: 1440, height: 860, alt: "client.com’s homepage" },
  sections: [
    // First, only if something has to be set up before the site works on their own: a key, a login, a billing owner.
    {
      id: "key", nav: "Set up first", title: "First, add the key",
      who: "Once, in Vercel",
      lead: "What it does, and what happens until it’s in.",
      blocks: [
        { kind: "steps", items: [{ title: "NAME_OF_THE_KEY", body: "Where they get it, from their own account.", copy: "NAME_OF_THE_KEY" }] },
        { kind: "steps", ordered: true, items: [{ title: "Open Vercel", body: "Go to the project, then Settings, then Environment Variables." }] },
      ],
    },
    {
      id: "change", nav: "Change a page", title: "Change a page",
      who: "Anyone, in Sanity",
      lead: "Most changes only need [client.sanity.studio](https://client.sanity.studio).",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "Open the page", body: "Pick its document in the list on the left: every document, by its real name." },
          { title: "Edit it", body: "Change the words, pictures, links or buttons." },
          { title: "Publish", body: "How long until it’s live." },
        ] },
        // the things people ask later: empty fields, pictures, where the navigation and the demo link live
        { kind: "steps", items: [{ title: "Pictures", body: "Upload them right in the field." }] },
      ],
    },
    {
      id: "add", nav: "Add a page", title: "Add a page",
      who: "Anyone, in Sanity",
      lead: "The kinds of page that become new pages on their own. No code needed.",
      blocks: [
        { kind: "tabs", label: "What you’re adding", tabs: [
          { id: "blog", label: "Blog post", steps: [{ title: "Create it", body: "In Sanity, open Blog post and press Create." }] },
        ] },
      ],
    },
    {
      id: "new", nav: "Build a new page", title: "Build a new page",
      who: "A developer, in the repo",
      lead: "What needs code, and the newest page to copy.",
      blocks: [
        { kind: "steps", ordered: true, items: [{ title: "The page", body: "`src/pages/<address>.astro`, put together from the components in `src/components`." }] },
        { kind: "prompt", title: "With Claude Code, this prompt gets it started", button: "Copy prompt", text: "Read README.md and PAGES.md. Add a new page at /<address>, built like …" },
      ],
    },
    {
      id: "where", nav: "Where things are", title: "Where things are",
      blocks: [
        { kind: "steps", items: [
          { title: "client.com", href: "https://client.com", body: "The site: where it’s hosted, the team and project names, and which branch deploys." },
          { title: "client.sanity.studio", href: "https://client.sanity.studio", body: "Where you edit." },
          { title: "the-repo", href: "https://github.com/client/the-repo", body: "The code, and which file explains what." },
        ] },
      ],
    },
  ],
} satisfies Guide;
