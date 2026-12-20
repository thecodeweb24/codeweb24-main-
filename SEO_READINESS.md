# CODEWEB24 SEO and Interaction Readiness

## Audit snapshot

- The project is a Next.js 15 App Router site deployable through Netlify or Vercel.
- Public content includes the homepage, projects index and dynamically generated project case studies, service pages, About, Insights, and legal pages. Project data is fetched from the separate CODEWEB24 project portal.
- The project had shared, generic metadata, no sitemap or robots route, no structured business identity, and an unhelpful default 404 page.
- There is no confirmed custom production domain, street address, social-profile URL, analytics ID, or Search Console account access in this repository.
- A Google site-verification token is already present in the site configuration. Its presence does not prove that the property is verified.
- The existing site describes website development, e-commerce, custom web apps, business automation, UI/UX and branding, and hosting and maintenance. No additional services have been added.

## Implemented

- Added distinct titles and descriptions, canonical URLs, Open Graph metadata, and Twitter card metadata for the homepage, projects, insights index, and planning guide.
- Canonicals and sitemap URLs use `NEXT_PUBLIC_SITE_URL` when supplied, otherwise Netlify's primary `URL` or Vercel's production/deployment URL. Vercel preview deployments are marked noindex. No guessed custom domain is hard-coded.
- Added `robots.txt` rules that allow search crawling and `OAI-SearchBot`, while disallowing `GPTBot` and `Google-Extended` model-training crawls. The search and training choices are independent.
- Added an automatically generated XML sitemap for public content and published project case studies. `lastmod` is intentionally omitted because the repository has no reliable page-update timestamps.
- Added `Organization`, `WebSite`, and `WebPage` JSON-LD from verified public name, logo, email, phone, and visible service information, plus `Article` and `BreadcrumbList` data for the planning guide. No address, opening hours, social profiles, reviews, or ratings are invented.
- Deploy Preview and branch deployments receive `noindex, nofollow`; the 404 page is also noindex.
- Added a small, visible FAQ using only information already present on the site and an accessible, designed 404 page.
- Updated the homepage copy to communicate the requested Ahmedabad, Gujarat, India, and remote-work focus without claiming a physical office.
- No local-business schema or Google Business Profile claims are included because a verified business address and eligibility are unavailable.
- Added an Insights index and one source-linked, practical website-planning guide. It avoids unverified prices, timelines, client outcomes, and unsupported technical claims.
- Pricing CTAs, service-card CTAs, project fallbacks, header/footer links, and project navigation now lead to working routes or the contact form. The pricing component is currently not mounted on either public route.
- The contact form now includes email and safely URL-encodes all values, including punctuation and newlines, in the WhatsApp message. The theme toggle works from its initial render and mobile-menu state is exposed accessibly.

## Qualitative keyword-to-page mapping

| Page | Search intent | Primary focus | Supporting topics |
| --- | --- | --- | --- |
| `/` | Commercial / service discovery | website development in Ahmedabad; web developer in Ahmedabad | software development, website design, custom web apps, e-commerce, Gujarat, India, remote projects |
| `/projects` | Commercial research / portfolio evaluation | CODEWEB24 website-development portfolio | delivered websites, e-commerce projects, web applications |
| `/insights/business-website-planning` | Informational / planning | how to plan a business website | website goals, content planning, mobile usability, performance, launch checklist |

This is an intent-based plan, not a measured keyword-volume or difficulty report. Search Console, Google Keyword Planner, and verified ranking data were not available, and public search-result scraping did not produce reliable local competitor or volume data. Broad “best developer in the world” claims are not used; ranking for any phrase cannot be guaranteed. Create dedicated service pages only when CODEWEB24 can provide distinct, specific service detail and proof, rather than duplicating city pages.

## Validation performed

- `npm audit` and `npm audit --omit=dev` report zero vulnerabilities. The compatible Next.js 15 dependency tree resolves PostCSS 8.5.35 throughout.
- `npx tsc --noEmit` passed.
- `npm run build` passed on Next.js 15.5.31 with simulated Vercel system URL variables. The generated sitemap used the Vercel production URL and contained four absolute URLs.
- Production route checks returned 200 for `/`, `/projects`, `/insights`, `/insights/business-website-planning`, `/robots.txt`, and `/sitemap.xml`; an unknown route returned 404. The homepage includes its canonical and JSON-LD, and the sitemap contains four URLs.
- The generated sitemap contained only the four public routes, with absolute URLs.
- Browser checks confirmed unique page titles/canonicals, parseable JSON-LD, three FAQ entries, no JavaScript page errors, and no horizontal overflow at a 390px mobile viewport.
- Interaction checks covered mobile navigation open/close, theme persistence, service/contact links, article-to-contact navigation, cross-route Get Started navigation, and encoded WhatsApp messages with and without an India state field.
- Lighthouse/PageSpeed field data was not collected: the verified production domain is not known, and no Search Console or PageSpeed account data was supplied.

## Owner setup still required

1. Set the Vercel project's production domain to the real canonical HTTPS domain. Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (or `VERCEL_URL`) is used automatically; to use a custom domain explicitly, set `NEXT_PUBLIC_SITE_URL` to its origin (for example `https://www.your-real-domain.com`) in Vercel and redeploy. Netlify's primary `URL` is also supported. The sitemap intentionally fails a production build if no deployment URL is available.
2. After deployment, open `/robots.txt` and `/sitemap.xml` on the real domain, then add the domain property in Google Search Console and submit `/sitemap.xml`. Confirm the existing Google verification token there.
3. Add and verify the site in Bing Webmaster Tools; submit its sitemap. IndexNow can be added after the verified domain and key are available.
4. Add real GA4/GTM IDs only if desired, then configure and test contact/WhatsApp conversion events. No placeholder tracking IDs were added.
5. Provide verified social profile URLs, business address/service-area eligibility, and project publication permissions before adding `sameAs`, local-business markup, location pages, or additional project-specific claims.
6. Use Search Console queries and Keyword Planner data to refine priorities and measure impressions, clicks, and conversions after the site has been crawled.

## Expanded implementation status

- Added an indexable `/services` page and seven dedicated service routes for website development, e-commerce, custom web applications, business automation, UI/UX and branding, hosting and maintenance, and industry solutions.
- Added `/about`, `/privacy`, and `/terms` routes.
- Added unique titles, descriptions, canonicals, Open Graph metadata, and page-specific `Service` or descriptive page metadata across the new routes.
- Added FAQPage JSON-LD for the homepage FAQs and `Service` plus `BreadcrumbList` JSON-LD for service pages.
- Removed the unverified homepage metrics and testimonial presentation rather than retaining unsupported commercial claims.
- Project data is fetched without caching so newly published CRM projects appear on page refresh.
- Added responsive portfolio cards with website-preview-first images, logo fallback, branded placeholders, missing-image logging, and real-data case-study routes.
- Added project case-study pages with overview, client/category/date, optional verified challenge/solution/services/technology fields, image gallery, live-project links, and related work. Fields absent from the CRM are not fabricated.
- Updated the sitemap to include currently published project case studies.
- Added privacy and terms links to the footer and updated navigation to link to real service and about routes.
- Removed training-crawl disallow rules for a neutral search and AI-discovery posture.
- Added `llms.txt` as an optional supplementary business-description resource.
- The sitemap now includes the homepage, services, about, projects, insights, article, privacy, terms, and seven service pages.

## Reference guidance

- [Google Search technical requirements](https://developers.google.com/search/docs/essentials/technical)
- [Google robots.txt guide](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google title-link guidance](https://developers.google.com/search/docs/appearance/title-link)
- [Google Local Business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- [Netlify environment variables](https://docs.netlify.com/build/functions/environment-variables/)
