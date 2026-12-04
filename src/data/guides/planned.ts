import type { Guide } from "./types.ts";

/* Planned, wrapped December 2026. Checked against PAGES.md in entr-engineering/marketing-website-2026 (PR 10):
   change both together. */
const IMG = "/images/guides/planned";

export default {
  client: "Planned",
  heading: "Building pages on planned.com",
  lead: "Every way to change or add a page, from a quick edit in Sanity to a brand new page in code.",
  wordmark: { src: `${IMG}/wordmark.webp`, width: 1081, height: 168 },
  film: { src: `${IMG}/home.mp4`, small: `${IMG}/home-800.mp4`, poster: `${IMG}/home.webp`, width: 1440, height: 860, alt: "planned.com’s homepage" },
  sections: [
    {
      id: "key", nav: "Translation key", title: "First, add 2 keys",
      who: "Once, in Vercel",
      lead: "New English words are translated into French and Spanish each time the site goes live, and Vercel needs 2 keys to do it. Until they’re in, a publish with new words won’t go live, and planned.com keeps its last version. Changes with no new words, like swapping a picture, still go live.",
      blocks: [
        { kind: "steps", items: [
          { title: "ANTHROPIC_API_KEY", body: "A key from Planned’s own Anthropic account, at console.anthropic.com. Translating a new page costs cents.", copy: "ANTHROPIC_API_KEY" },
          { title: "SANITY_TOKEN", body: "An Editor token from sanity.io/manage, in project k7mm0ko5, under API, then Tokens.", copy: "SANITY_TOKEN" },
        ] },
        { kind: "steps", ordered: true, items: [
          { title: "Open Vercel", body: "Go to planned-website, then Settings, then Environment Variables." },
          { title: "Add both keys", body: "For Production only, marked Sensitive." },
          { title: "Redeploy", body: "Redeploy the latest production deployment. Translation takes care of itself from there." },
        ] },
      ],
    },
    {
      id: "change", nav: "Change a page", title: "Change a page",
      who: "Anyone, in Sanity",
      lead: "Most changes only need [planned.sanity.studio](https://planned.sanity.studio).",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "Open the page", body: "Pick its document in the list on the left: Homepage, Site settings, a product page, AI approach, Customers, a customer story, Guides, Blog, a blog post, Careers, Book a demo or Become a supplier." },
          { title: "Edit it", body: "Change the words, pictures, links or buttons. The tabs at the top group the fields." },
          { title: "Publish", body: "The site rebuilds, and the change is live in 2 to 3 minutes, in all 3 languages." },
        ] },
        { kind: "steps", items: [
          { title: "Empty fields", body: "On the Homepage and Site settings, an empty field shows what the site launched with, so clearing one never blanks a section." },
          { title: "Pictures", body: "Upload them right in the field. Sanity serves each one at the size the page needs." },
          { title: "Product screens", body: "They come from the Screenshots library. Replace one there and every page using it updates." },
          { title: "Site settings", body: "The navigation, footer, social links, the default sharing image and “Hide every Book a demo”." },
          { title: "Calendly links", body: "In Book a demo, under Calendars." },
        ] },
      ],
    },
    {
      id: "add", nav: "Add a page", title: "Add a page",
      who: "Anyone, in Sanity",
      lead: "Blog posts, customer stories and product pages become new pages on their own when you publish them. No code needed.",
      blocks: [
        { kind: "tabs", label: "What you’re adding", tabs: [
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
        ] },
      ],
    },
    {
      id: "webflow", nav: "Webflow pages", title: "Webflow pages",
      who: "Anyone, in Webflow",
      lead: "These pages are still served from Webflow, at the same planned.com addresses.",
      blocks: [
        { kind: "steps", items: [
          { title: "Events", body: "/resources/events, and the 8 event pages" },
          { title: "Playbooks", body: "Each playbook’s own page, under /resources/playbooks" },
          { title: "AI release", body: "/ai-approach/ai-release" },
          { title: "Human service", body: "/ai-approach/human-service" },
          { title: "Press", body: "/press" },
          { title: "Legal", body: "The privacy policy, terms of use and supplier terms, under /legal" },
        ] },
        { kind: "steps", items: [
          { title: "Editing one", body: "Edit it in Webflow and publish to the staging address, planned-rebuild.webflow.io, as before. planned.com shows the change shortly after." },
          { title: "Adding one", body: "A new Webflow page works on planned.com at the same address. To list it for search engines, a developer adds the address to `src/data/webflow-pages.mjs`." },
          { title: "The plan", body: "Keep the Webflow plan active while any page still lives there." },
        ] },
      ],
    },
    {
      id: "new", nav: "Build a new page", title: "Build a new page",
      who: "A developer, in the repo",
      lead: "A page with its own layout, like a landing page or pricing, is built in code from the site’s own components. Become a supplier is the most recent one to copy.",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "The page", body: "`src/pages/<address>.astro`, put together from the components in `src/components` and `src/components/pages`, inside `InnerPage` with a new `kind`. Reuse what’s there before writing anything new." },
          { title: "The words", body: "A JSON file in `src/data` with the starting copy, and a Sanity document type in `studio/schemaTypes/pages.ts`, so your team can edit it." },
          { title: "The wiring", body: "Its address in `src/lib/pages.mjs`, the sitemap, the QA list and the tests, and its document in `scripts/sanity-seed.mjs`. If the address was a Webflow page, take it out of `src/data/webflow-pages.mjs`." },
          { title: "The checks", body: "`npm run build` and `npm test`, then push a branch for a Vercel preview and run `npm run qa -- --base <preview>`." },
          { title: "Going live", body: "Merge to `main`, run `npm run sanity:seed -- --pages-only` and `cd studio && npx sanity deploy`. Add the new type to the “Rebuild planned.com” webhook in sanity.io/manage, under API, then Webhooks. Then run the QA pass on planned.com." },
        ] },
        { kind: "prompt", title: "With Claude Code, this prompt gets it started", button: "Copy prompt", text: "Read README.md and PAGES.md. Add a new page at /<address>, built like src/pages/resources/become-a-partner.astro: from the existing components, with its copy in src/data/<name>.json and a Sanity document type, wired into pages.mjs, the sitemap, the seed, the QA list and the tests. Here’s the content: …" },
      ],
    },
    {
      id: "languages", nav: "French and Spanish", title: "French and Spanish",
      who: "Anyone, in Sanity",
      lead: "Every page built here is also in Quebec French and Latin American Spanish, translated automatically. There’s nothing to do when you add one.",
      blocks: [
        { kind: "lines", items: [
          { label: "planned.com", text: "The AI Operating System for Events", lang: "en" },
          { label: "planned.com/fr", text: "Le système d’exploitation IA pour les événements", lang: "fr" },
          { label: "planned.com/es", text: "El sistema operativo de IA para eventos", lang: "es" },
        ] },
        { kind: "steps", items: [
          { title: "Fix a line", body: "Open Translations: French, or Spanish. Find the line, change it and publish. Your wording wins from then on." },
          { title: "Set the words", body: "Translation glossary holds the names that are never translated, and the words that must always be used, like planner as organisateur and quote as soumission." },
          { title: "Shared French", body: "Careers, then French, holds your own French for the navigation and footer. It’s used first on every French page." },
        ] },
      ],
    },
    {
      id: "where", nav: "Where things are", title: "Where things are",
      blocks: [
        { kind: "steps", items: [
          { title: "planned.com", href: "https://planned.com", body: "The site. It’s on Vercel, in team Planned, project planned-website. The main branch deploys production, and every other branch gets a preview." },
          { title: "planned.sanity.studio", href: "https://planned.sanity.studio", body: "Where you edit. Sanity, project k7mm0ko5." },
          { title: "marketing-website-2026", href: "https://github.com/entr-engineering/marketing-website-2026", body: "The code, on GitHub under entr-engineering. README.md explains how it fits together, PAGES.md is this guide in full, and CHANGES.md lists every change." },
          { title: "planned-rebuild", href: "https://planned-rebuild.webflow.io", body: "The Webflow project, for the pages that still live there." },
        ] },
      ],
    },
  ],
} satisfies Guide;
