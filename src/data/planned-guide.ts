/* The words of Planned's handoff guide (src/pages/guides/planned.astro), checked against PAGES.md in
   entr-engineering/marketing-website-2026, PR 10. Change both together. */
export const IMG = "/images/guides/planned";

export const SECTIONS = [
  { id: "key", nav: "Translation key", title: "First, add 2 keys" },
  { id: "change", nav: "Change a page", title: "Change a page" },
  { id: "add", nav: "Add a page", title: "Add a page" },
  { id: "webflow", nav: "Webflow pages", title: "Webflow pages" },
  { id: "new", nav: "Build a new page", title: "Build a new page" },
  { id: "languages", nav: "French and Spanish", title: "French and Spanish" },
  { id: "where", nav: "Where things are", title: "Where things are" },
] as const;

/** planned.com's own homepage headline, as it's live in each language. */
export const HEADLINE = [
  { id: "en", path: "planned.com", text: "The AI Operating System for Events" },
  { id: "fr", path: "planned.com/fr", text: "Le système d’exploitation IA pour les événements" },
  { id: "es", path: "planned.com/es", text: "El sistema operativo de IA para eventos" },
];

export const KEYS = [
  { name: "ANTHROPIC_API_KEY", body: "A key from Planned’s own Anthropic account, at console.anthropic.com. Translating a new page costs cents." },
  { name: "SANITY_TOKEN", body: "An Editor token from sanity.io/manage, in project k7mm0ko5, under API, then Tokens." },
];

export const KINDS = [
  {
    id: "blog", label: "Blog post",
    steps: [
      { title: "Create it", body: "In Sanity, open Blog post and press Create." },
      { title: "Fill it in", body: "The title, Address (lowercase words with dashes, like `holiday-party-guide`), Date, picture and words. Inside the body, Quote, Figures, Statement, Callout, Facts, Picture and Button add the accents the other posts use." },
      { title: "Pick a category", body: "Use one of the short names in the Blog document’s Categories. Leave it empty and it becomes a Guides & Ebooks post, listed on Guides instead." },
      { title: "Publish", body: "It shows on the Blog and at its own address, in all 3 languages." },
    ],
  },
  {
    id: "story", label: "Customer story",
    steps: [
      { title: "Create it", body: "In Sanity, open Customer story and press Create." },
      { title: "Fill it in", body: "The headline, Address, the facts beside the headline, the quote, the parts and the results figures. Then its card for the Customers page." },
      { title: "Set its place", body: "Order on Customers decides where its card sits." },
      { title: "Publish", body: "The story and its card go live together, in all 3 languages." },
    ],
  },
  {
    id: "product", label: "Product page",
    steps: [
      { title: "Create it", body: "In Sanity, open Product page and press Create." },
      { title: "Fill it in", body: "It works the same way as a post or a story." },
      { title: "Publish", body: "The page joins the Products menu by itself." },
      { title: "Plan for the homepage", body: "Its product cards are designed for the 4 products you have, so a 5th also needs a design pass there." },
    ],
  },
];

export const WEBFLOW = [
  { name: "Events", path: "/resources/events, and the 8 event pages" },
  { name: "Playbooks", path: "Each playbook’s own page, under /resources/playbooks" },
  { name: "AI release", path: "/ai-approach/ai-release" },
  { name: "Human service", path: "/ai-approach/human-service" },
  { name: "Press", path: "/press" },
  { name: "Legal", path: "The privacy policy, terms of use and supplier terms, under /legal" },
];

/** `code` in a body is set between backticks. */
export const BUILD = [
  { title: "The page", body: "`src/pages/<address>.astro`, put together from the components in `src/components` and `src/components/pages`, inside `InnerPage` with a new `kind`. Reuse what’s there before writing anything new." },
  { title: "The words", body: "A JSON file in `src/data` with the starting copy, and a Sanity document type in `studio/schemaTypes/pages.ts`, so your team can edit it." },
  { title: "The wiring", body: "Its address in `src/lib/pages.mjs`, the sitemap, the QA list and the tests, and its document in `scripts/sanity-seed.mjs`. If the address was a Webflow page, take it out of `src/data/webflow-pages.mjs`." },
  { title: "The checks", body: "`npm run build` and `npm test`, then push a branch for a Vercel preview and run `npm run qa -- --base <preview>`." },
  { title: "Going live", body: "Merge to `main`, run `npm run sanity:seed -- --pages-only` and `cd studio && npx sanity deploy`. Add the new type to the “Rebuild planned.com” webhook in sanity.io/manage, under API, then Webhooks. Then run the QA pass on planned.com." },
];

export const PLACES = [
  { link: "planned.com", href: "https://planned.com", body: "The site. It’s on Vercel, in team Planned, project planned-website. The main branch deploys production, and every other branch gets a preview." },
  { link: "planned.sanity.studio", href: "https://planned.sanity.studio", body: "Where you edit. Sanity, project k7mm0ko5." },
  { link: "marketing-website-2026", href: "https://github.com/entr-engineering/marketing-website-2026", body: "The code, on GitHub under entr-engineering. README.md explains how it fits together, PAGES.md is this guide in full, and CHANGES.md lists every change." },
  { link: "planned-rebuild", href: "https://planned-rebuild.webflow.io", body: "The Webflow project, for the pages that still live there." },
];

export const PROMPT = "Read README.md and PAGES.md. Add a new page at /<address>, built like src/pages/resources/become-a-partner.astro: from the existing components, with its copy in src/data/<name>.json and a Sanity document type, wired into pages.mjs, the sitemap, the seed, the QA list and the tests. Here’s the content: …";
