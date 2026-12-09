import type { Guide } from "./types.ts";

/* Pave, December 2026. Not a wrap: pave.com stays on Webflow and Kinetic keeps building it. Pave's team asked how to
   make their own small edits without breaking anything (the footer pricing link and the repeat Grammarly quote, Dec 8),
   so this covers the CMS jobs they hit and when to hand something back. Every field name and screen was checked in
   Pave's Webflow on Dec 9, 2026 (screenshots in public/images/guides/pave). If they move to Sanity, this becomes that
   guide. */
const IMG = "/images/guides/pave";
/* Screenshots are 2.2 times their size here, captured in tiles with Chrome's zoom and stitched (Hunter, Dec 9: the
   first set "look very blurry"). width and height are the size they show at. */
const shot = (name: string, width: number, height: number, alt: string, caption?: string) =>
  ({ kind: "shot" as const, src: `${IMG}/${name}-2x.webp`, width, height, alt, caption });

export default {
  client: "Pave",
  heading: "Editing pave.com in Webflow",
  lead: "The quick changes your team can make on its own: links, quotes, posts and words on a page, and what to send our way instead.",
  // printed by scripts/guide-film.mjs
  wordmark: { src: `${IMG}/wordmark.webp`, width: 118, height: 35 },
  film: { poster: `${IMG}/home.webp`, width: 1440, height: 860, alt: "pave.com’s homepage" },
  sections: [
    {
      id: "start", nav: "Where things live", title: "Where things live",
      who: "Anyone, in Webflow",
      lead: "Open [Pave in Webflow](https://pave-v2.design.webflow.com). The 2 tabs at the top left are all you need: CMS for content, Design for the pages themselves.",
      blocks: [
        { kind: "steps", items: [
          { title: "CMS", body: "Most edits live here: blog posts, customer stories, quotes, logos, and even the links in the menu and the footer. It’s a list of collections on the left, each a list of items." },
          { title: "Design", body: "The pages and their layout. Good for changing the words on a page. Anything about layout, spacing or style is worth sending to us instead." },
          { title: "Staging", body: "[pave-v2.webflow.io](https://pave-v2.webflow.io) is a private copy of the site behind a Webflow login. Pages go there first, so you can check them before pave.com." },
        ] },
        shot("cms", 800, 540, "The CMS tab in Webflow, with Pave’s collections on the left and Blog Posts open", "The CMS tab. Collections on the left, their items on the right."),
      ],
    },
    {
      id: "safe", nav: "Without breaking anything", title: "Editing without breaking anything",
      who: "Anyone, in Webflow",
      lead: "Most of Webflow’s settings shape how the whole site looks and works, so it’s easy to feel unsure in there. These are the habits that keep a change small and easy to undo.",
      blocks: [
        { kind: "steps", items: [
          { title: "Stay in the fields", body: "In the CMS, change only an item’s fields. Leave the collection’s Settings, its fields and anything under Site settings to us." },
          { title: "Nothing is live until you publish", body: "Edits wait as a draft until you press Publish now, so you can stop and close the tab at any point." },
          { title: "Unpublish, don’t delete", body: "Taking something off the site keeps the item, ready to publish again. Deleting it can’t be undone." },
          { title: "See what changed", body: "At the bottom of every item, “View all activity for this item” opens its history." },
          { title: "In Design, only words", body: "The panel on the right (Style, Settings, Interactions) changes how an element looks and behaves everywhere it’s used. If you need anything there, send it to us." },
          { title: "Undo", body: "In Design, Command Z undoes the last change, and nothing reaches pave.com until you publish." },
        ] },
      ],
    },
    {
      id: "links", nav: "Menu and footer links", title: "Change a menu or footer link",
      who: "Anyone, in the CMS",
      lead: "The links in the menu and the footer are CMS items, so changing one never means touching a page.",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "Open the collection", body: "Footer Links for the footer, Main Navigation and Main Navigation Columns for the menu at the top." },
          { title: "Pick the link", body: "Its name is the words people see, like Plans & Pricing." },
          { title: "Change the Url", body: "A page on pave.com starts with a slash, like `/pricing`. A page on another site gets its full address, starting `https://`." },
          { title: "Publish now", body: "The button at the top right. The link changes on every page at once." },
        ] },
        shot("footer-link", 1300, 530, "The Plans & Pricing item in Footer Links, with its Url set to /pricing", "Plans & Pricing in Footer Links. Its Url decides where the link goes."),
      ],
    },
    {
      id: "quotes", nav: "Customer quotes", title: "Customer quotes",
      who: "Anyone, in the CMS",
      lead: "Every quote on the site is an item in Testimonials. To take one down, unpublish it rather than deleting it, so it’s there if you want it back. That’s how the repeat Grammarly quote and Yvonne’s Clio quote came off.",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "Open Testimonials", body: "Each item is 1 quote, with the company, the person, their title and photo." },
          { title: "Pick the quote", body: "If a company has 2, the Quote field shows which one is which." },
          { title: "Unpublish it", body: "Open the arrow beside Publish now, then Unpublish. Its status goes to Draft and it leaves the site." },
        ] },
        shot("quotes", 743, 570, "The Testimonials collection, with a second Grammarly and Clio quote set to Draft", "The second Grammarly and Clio quotes, unpublished and kept as Drafts."),
        shot("unpublish", 1076, 220, "The arrow beside Publish now, open, showing Unpublish", "Unpublish sits under the arrow beside Publish now."),
        { kind: "steps", items: [
          { title: "Where it sits on Customers", body: "Grid order sets its place in the grid on /customers, shared with the customer stories. Leave it empty and the quote isn’t on /customers." },
          { title: "Card size", body: "Tall for a short quote, big for a long one, full for a whole row." },
          { title: "Card colour and logo", body: "The card’s colour, and the trimmed logo it shows. Each field says what it does right under its name." },
        ] },
        shot("quote-fields", 560, 335, "A testimonial’s Grid order, Card size, Card colour and Card logo fields", "Each field has a short note under its name. Worth a read before changing one."),
      ],
    },
    {
      id: "posts", nav: "Blog posts", title: "Add or change a blog post",
      who: "Anyone, in the CMS",
      lead: "Posts live in Blog Posts and show on Articles by themselves once they’re published.",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "Start one", body: "In Blog Posts, press New item, or open a post to change it." },
          { title: "Fill it in", body: "The name, the Cover (2400 by 1050), the Meta title and Meta description, the Author and the Body." },
          { title: "Pick its categories", body: "Use Categories, the one marked “New, use this one”. That’s what the category tabs on Articles go by." },
          { title: "Set the date once", body: "Date is the day it first goes live and never changes. For later edits, change Updated date instead." },
          { title: "Publish now", body: "Until then your edits wait as a draft, and the post shows Changes in draft in the list." },
        ] },
        shot("post", 790, 720, "A blog post open in the CMS, showing its cover, meta fields and categories", "A post’s fields. The notes under each name say what it’s for."),
      ],
    },
    {
      id: "words", nav: "Words on a page", title: "Change the words on a page",
      who: "Anyone, in Design",
      lead: "For copy that isn’t in the CMS, like a headline on the homepage.",
      blocks: [
        { kind: "steps", ordered: true, items: [
          { title: "Open the page", body: "The Pages icon, second in the bar down the left, lists every page. Pages marked Draft or Branch are still being built, so leave those to us." },
          { title: "Change the words", body: "Double-click the text on the page and type. Only the words, nothing in the panel on the right." },
          { title: "Publish to staging", body: "Publish at the top right, then Publish to staging. Check the page on [pave-v2.webflow.io](https://pave-v2.webflow.io)." },
          { title: "Then pave.com", body: "Publish again and choose Publish to all domains." },
        ] },
        shot("pages", 440, 560, "The Pages panel in Webflow’s Design tab", "The Pages panel. Draft pages and Branches are work in progress."),
        shot("publish", 962, 228, "Webflow’s Publish panel, with Staging and Production side by side", "Staging first, then all domains, which includes pave.com."),
      ],
    },
    {
      id: "us", nav: "Send it to us", title: "What to send our way",
      who: "Kinetic, in Slack",
      lead: "If it isn’t one of the above, send it over in Slack and we’ll take care of it.",
      blocks: [
        { kind: "steps", items: [
          { title: "New pages", body: "Or a new section on a page that exists." },
          { title: "Layout and style", body: "Spacing, sizes, colours, or anything in the panel on the right in Design." },
          { title: "Forms and scripts", body: "Demo forms, Marketo, Chili Piper, tracking and anything in custom code." },
          { title: "When something looks off", body: "A broken page or a link that goes nowhere. A screenshot and the page’s address is all we need." },
          { title: "If the site moves to Sanity", body: "This guide moves with it, with the same steps for Sanity." },
        ] },
      ],
    },
  ],
};
