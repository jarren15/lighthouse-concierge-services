# Lighthouse Concierge Services website

Website for Lighthouse Concierge Services, run by founder Michelle Collier in the Yuba-Sutter area (Yuba City, Marysville). Tagline: "Helping Businesses Grow & Busy Lives Flow."

`AGENTS.md`, `CLAUDE.md` and `.github/copilot-instructions.md` are identical copies. Change all three together.

## Where the facts come from

- `context/reference-notes.txt`: client notes and a link to the client's ChatGPT brief (site plan, page content, branding).
- `context/logo.jpg`: current logo. It's small (500 × 500) with a white background. A better file has been asked for.
- If something isn't in these sources or this file, ask. Don't guess.
- Be consistent: same names, formats and patterns every time. Say exactly what you mean, and don't vary things for no reason.

## Current phase

- Build the home page first, as a sample for the client.
- Use placeholder text and photos for now. Real content comes later.

## Tech stack

- **Astro**, built as plain static files (the `dist/` folder) and uploaded to the host.
- **Plain CSS**, no styling library.
- **Astro's built-in image optimization** and **`@astrojs/sitemap`**.
- Later, when the full site is built:
  - **Less Annoying CRM** web form for the contact form (check it can be styled to match).
  - **Calendly** for booking consultations.
  - **YouTube** embeds for videos.
  - **Pagefind** for the resource directory search.
- Client self-editing is planned (Keystatic was the pick), but it needs a server, which GoDaddy's basic Web Hosting plan probably can't run (GoDaddy sells Node.js hosting separately). Revisit before adding it.
- Don't add other dependencies unless they're really needed.

## Hosting and domain

- Domain: **concierge-4u.com**, at GoDaddy.
- Hosting: a basic GoDaddy **Web Hosting** plan, which the client still has to buy. Not the GoDaddy Website Builder or WordPress plans.
- The client also owns lighthouseconcierges.com and welcomeyubasutterbusiness.com (the magazine). Neither is part of this site yet.
- lighthouseconcierges.com expires 2/28/2027. Its old WordPress hosting expired 11/28/2026.

## GoDaddy and browser access

- The domains are in Michelle Collier's GoDaddy account. We get in through Dianne's delegate access ("Products & Domains" level).
- Use the **`playwright-extension-chrome`** MCP server. It opens Dianne's Chrome profile (`Profile 2`), which is signed in to GoDaddy. Click **Allow** on the Playwright connect page when asked.
- To open the client's account: go to Delegate Access, click **Access now** next to Michelle Collier, and click **Exit access** when done.
- Links:
  - Delegate Access: https://account.godaddy.com/access
  - My Products: https://account.godaddy.com/products
  - Domain Manager: https://dcc.godaddy.com/
  - DNS for concierge-4u.com: https://dcc.godaddy.com/control/dnsmanagement?domainName=concierge-4u.com
- Look only. Don't buy, renew, change DNS or accept anything without the user's OK.
- Open your own tab, close only that tab when done, and never sign out.
- The ChatGPT brief link only loads in a real browser. Use the main `playwright` MCP server for it.
- Playwright saves snapshots and logs to `.playwright-mcp/`. Git ignores that folder, but it can hold client account details, so delete it when you're done.

## Branding and design

- Colors: black `#171717`, gold `#C5A46D`, cream `#F5EFE4`, white `#FFFFFF`.
- Font: **Inter** for headings and body text, with the system sans-serif font as the fallback. Load it with Astro's built-in `fonts` setting and the Fontsource provider, so it's served from the site itself and needs no license fee.
- Look: elegant, timeless, welcoming, with refined minimalism. Cream and white backgrounds with some black sections, thin gold lines.
- Every page follows this design standard:
  - **Whitespace:** generous space around and between sections, so each one stands on its own.
  - **Bento grid:** show groups of related items, like services, as tiles of different sizes on a CSS grid. Make the most important tile the largest. Stack the tiles in one column on phones.
  - **Bold type:** large headings on a clear size scale, so visitors see what matters most at a glance.
  - **Subtle depth:** soft, low shadows or light layering on tiles and raised elements. Nothing heavy.
  - **Glass:** use it only where an element sits over a photo or scrolling content, like a sticky header or a panel on a photo. Give it a translucent surface, a light background blur and a thin, semi-transparent border. Text on glass must meet WCAG 2.2 AA contrast against the lowest-contrast part of what's behind it. Use a solid surface instead when the browser doesn't support `backdrop-filter` or the visitor has turned on reduced transparency. Keep the blur small and glass surfaces few, so pages stay fast.
  - **Corners:** round only self-contained components, using two sizes: the larger one for tiles, cards, glass panels, standalone photos and interactive containers like menus and dialogs, and the smaller one for buttons, form fields and anything inside a rounded component. Keep structural parts square: the header, the footer, full-width sections and layouts, and the thin gold lines. Keep rounding moderate: no pill-shaped buttons or heavily rounded tiles.
  - **Motion:** animate only where it helps visitors follow what changed, plus subtle reveals as content scrolls into view. Keep animations fluid and short, and make page and state changes seamless. Use CSS, including cross-document view transitions for page changes and scroll-driven animations for reveals, and no animation libraries. Content must stay fully visible when the browser doesn't support an animation, when the page is printed, and while it has focus.
  - **Microinteractions:** hover, focus and press states on links, buttons and tiles. Each one gives feedback on what the visitor did; none are decoration.
- Buttons: black with gold text, or gold with black text.
- Avoid: lots of icons, little decorative widgets, swooping lines, busy backgrounds, or anything that looks like a generic template.
- Design around people and what they came to do: find the right service and get in touch. Keep it modern and intuitive, and give every element a reason to be there.
- Accessibility: meet WCAG 2.2 AA. Large, readable text, strong contrast, simple navigation.
- Must work on phones, tablets and desktops.
- Keep pages fast: optimized images, little JavaScript.
- Set colors, fonts, type sizes, spacing, shadows, glass surfaces, corner sizes, animation timings and button styles once as CSS variables and reuse them everywhere.
- Respect the visitor's reduced-motion setting: turn off nonessential animations and transitions.
- If a design choice conflicts with accessibility, ease of use or speed, those win.
- Respect privacy: collect only what's needed, no tracking without consent, nothing that autoplays.
- Use new tech only when it clearly helps visitors.

## Site map

Main pages: Home, About, Personal Concierge, Business Concierge, Travel, Resources, Contact. Build so more pages can be added later without a redesign.

The full site also needs: click-to-call, a contact form with a service picker, online booking, a blog with videos, testimonials, before-and-after galleries, magazine links, local SEO, and a privacy policy and terms.

## Content rules

- Don't advertise licensed home care, hands-on caregiving, giving medication, or medical services.
- Describe moving help as packing, unpacking and coordination, not transporting people's belongings.
- Travel planning, travel companionship and payment processing offers must be confirmed by the client before they go live. California has registration rules for selling travel.
- Don't publish pricing, unconfirmed credentials, contact details or guarantees until the client confirms them.
- The Welcome Yuba-Sutter Business Magazine keeps its own website. Only link to it.

## Waiting on the client

- GoDaddy Web Hosting plan.
- A better logo file, ideally with a clear background.
