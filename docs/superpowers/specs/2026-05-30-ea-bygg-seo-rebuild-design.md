# EA Bygg & Detalj SEO Rebuild Design

Date: 2026-05-30
Status: Design approved, pending written spec review
Source capture: `html-via-web.txt`

## Goal

Rebuild the current EA Bygg & Detalj website as a Next.js 16 site with stronger search visibility, better crawlability, and clearer conversion paths for quote requests and direct contact.

The rebuild should preserve the recognizable brand direction from the copied page while replacing the React single-page-app shape with a static, semantic, SEO-first App Router site.

## Current Page Findings

The copied page contains these useful business and content signals:

- Brand: EA Bygg & Detalj / EA Bygg & Detalj AB.
- Current domain: `https://eabyggdetalj.se`.
- Phone: `073 425 25 75`.
- Email: `info@eabyggdetalj.se`.
- Instagram: `https://www.instagram.com/eabyggdetalj/`.
- Services: renovering och ombyggnad, totalentreprenad.
- About copy: construction and contracting company with more than 10 years of experience.
- Visual assets referenced under `/images/*`, including logo, certification image, bathroom, house, construction, and living room imagery.

The copied page also has SEO weaknesses:

- SPA markup depends on a root JavaScript bundle for meaningful rendering.
- Page language is set to `en` despite Swedish content.
- Title and keyword metadata are generic.
- No meta description is present.
- No canonical URL is present.
- No visible structured business data is present.
- Services are combined into one page with limited search-intent separation.
- Navigation uses buttons and hash placeholders rather than crawlable page links.
- Image alt text is incomplete.

## External Business Signals

Public listings found during discovery support these business details:

- Legal name: EA Bygg & Detalj AB.
- Organization number: `559542-1792`.
- Address: Gaffelseglet 44, 136 56 Vega.
- Phone/email match the current page.
- Activity category: carpentry and building work.
- Service area assumption for SEO: Vega, Haninge, Stockholm south, and Stockholms län.

These details should be treated as editable content data, not hard-coded throughout components.

## Recommended Approach

Build an SEO-first multi-page site instead of cloning the current one-page SPA.

This is the strongest approach because each page can target one search intent and have unique metadata, headings, copy, structured data, and internal links. A single-page rebuild would be faster, but weaker for local construction SEO.

## Site Structure

Create these routes:

- `/`
  - Homepage for brand, local positioning, services summary, trust signals, and primary CTA.
- `/tjanster`
  - Service hub with links to service pages.
- `/tjanster/renovering-ombyggnad`
  - Dedicated service page for renovation, remodeling, carpentry, and building-firm searches.
- `/tjanster/totalentreprenad`
  - Dedicated service page for turnkey construction, coordination, and project-management searches.
- `/om-oss`
  - Trust page for company story, experience, certification, quality, and local presence.
- `/kontakt`
  - Contact and quote-request page with phone, email, address, and form UI.

## SEO Model

Use Next.js 16 App Router with static server-rendered pages.

SEO priorities follow this order:

1. Crawlability and indexation.
2. Technical foundations and Core Web Vitals.
3. On-page optimization.
4. Content quality and trust.
5. Authority, local profiles, reviews, and links.

Each page should have:

- One unique `h1`.
- Unique `title` and `description` metadata.
- Canonical URL.
- Open Graph metadata.
- Clear internal links to related pages.
- Swedish copy with natural local search terms.
- Descriptive image alt text.

Technical targets:

- LCP under 2.5 seconds.
- INP under 200 milliseconds.
- CLS under 0.1.
- No horizontal scroll on mobile.
- No important page more than 3 clicks from the homepage.
- HTTPS canonical URLs only.
- Lowercase, hyphen-separated URLs.

Global SEO files and data:

- `app/sitemap.ts` for all public routes.
- `app/robots.ts` allowing public crawling and linking to the sitemap.
- Site-wide metadata defaults in `app/layout.tsx`.
- Swedish document language: `lang="sv"`.
- JSON-LD rendered as `application/ld+json`.

Robots policy:

- Allow standard search crawlers unless launch requirements change.
- Do not accidentally block AI search/citation bots such as GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, anthropic-ai, Google-Extended, or Bingbot.
- If the client later wants to block AI training, make that a separate business decision and avoid blocking search-and-citation crawlers by accident.

Structured data:

- Use `LocalBusiness` or a construction-focused subtype compatible with Schema.org, such as `HomeAndConstructionBusiness`.
- Include business name, URL, logo, phone, email, address, area served, sameAs Instagram link, and organization number where appropriate.
- Keep JSON-LD generated from centralized company data so public details stay consistent.
- Add FAQPage JSON-LD only on pages with visible FAQ content.
- Validate schema with a rendered-page method or Rich Results Test, not only curl output.

SEO writing guidance:

- Write for Swedish customers first; do not keyword stuff.
- Use local modifiers naturally: Vega, Haninge, Stockholm, Stockholms län.
- Use service terms naturally: byggföretag, byggfirma, snickare, renovering, ombyggnad, totalentreprenad.
- Add FAQ content only where it answers real customer questions and supports search intent.
- Put the main keyword and local modifier in the first 100 words when natural.
- Keep titles roughly 50-60 characters and meta descriptions roughly 150-160 characters.
- Avoid duplicate titles, duplicate descriptions, and cannibalized page targets.

AI search and answer-engine guidance:

- Write people-first content, then structure it so AI systems can extract accurate answers.
- Start major sections with direct, self-contained answers when appropriate.
- Use short answer blocks of roughly 40-60 words for common customer questions.
- Add dated freshness signals on substantive guide/service content where useful.
- Prefer factual, specific claims over generic marketing claims.
- Cite external sources only when making claims that need evidence; do not fabricate statistics.
- Keep contact details, service areas, and service definitions visible in crawlable HTML.
- Consider adding `llms.txt` as a public summary of the company, services, contact details, and key URLs for non-Google AI systems.

## Visual Direction

Preserve the recognizable brand feel:

- Black header and footer.
- Blue accent for headings and calls to action.
- Clean sans-serif typography similar to Poppins.
- Existing construction/home imagery where asset files are available.
- Existing logo and certification imagery where asset files are available.

Improve the current page:

- Hero should include a clear text headline and CTA, not only logos over a background.
- Navigation should use crawlable links.
- Mobile layout should be first-class, not duplicated desktop markup.
- CTAs should be visible above the fold and repeated near the end of key pages.
- Trust signals should be scannable: certification, F-skatt, local company, 10+ years experience.

## Architecture

Use:

- Next.js 16.
- App Router.
- TypeScript.
- Server components by default.
- Static rendering for all marketing pages.
- `next/image` for local images.
- No Bootstrap dependency unless implementation discovers a strong reason to keep it.

Recommended source organization:

- `app/` for routes, metadata files, and global layout.
- `components/` for shared layout and marketing components.
- `data/company.ts` for company/contact/social/service-area data.
- `data/services.ts` for service page content and metadata inputs.
- `lib/seo.ts` for metadata helpers and JSON-LD helpers.

Suggested components:

- `Header`
- `Footer`
- `Hero`
- `SectionHeading`
- `ServiceCard`
- `TrustBar`
- `CtaBand`
- `ContactDetails`
- `ContactForm`
- `JsonLd`

## Content Model

Central company data:

- Name: EA Bygg & Detalj AB.
- Display name: EA Bygg & Detalj.
- Domain: `https://eabyggdetalj.se`.
- Org number: `559542-1792`.
- Phone: `073 425 25 75`.
- Email: `info@eabyggdetalj.se`.
- Address: Gaffelseglet 44, 136 56 Vega.
- Instagram: `https://www.instagram.com/eabyggdetalj/`.

Primary services:

- Renovering och ombyggnad.
- Totalentreprenad.

Secondary keywords may appear in copy when natural:

- Snickeri.
- Byggservice.
- Byggprojekt.
- Projektledning.
- Kvalitetssäkring.

Potential customer questions to cover in visible FAQ sections:

- Vad ingår i en totalentreprenad?
- Utför ni renoveringar i Haninge och Stockholm?
- Kan privatpersoner begära kostnadsfri offert?
- Hjälper ni både privatpersoner och företag?
- Hur kontaktar man EA Bygg & Detalj snabbast?

These FAQs should be answered plainly on the relevant page and only marked up with FAQPage schema if the same questions and answers are visible to users.

## Programmatic SEO Position

Do not generate many location pages in the first implementation.

Local landing pages can be useful later, but only if each page has unique, useful content and real search demand. Thin city-name swaps would create doorway-page risk and weaken quality.

Approved first-version pSEO stance:

- Build the architecture so location pages can be added later.
- Launch only core pages with strong unique content.
- Treat Vega, Haninge, Stockholm south, and Stockholms län as service-area signals inside core content.
- If adding location pages later, use subfolders such as `/omraden/haninge` rather than subdomains.
- Each future location page must include unique local relevance, service details, internal links, and conversion paths.
- Noindex or skip any location page that cannot provide unique value.

Future pSEO candidates:

- `/omraden/haninge`
- `/omraden/vega`
- `/omraden/stockholm-soderort`
- service plus location pages only after keyword validation, for example `/tjanster/renovering-haninge`.

## Contact Behavior

First implementation should provide:

- Clickable `tel:` phone link.
- Clickable `mailto:` email link.
- Contact form UI with name, email, phone, and message fields.

Form submission should be deferred unless a real provider or API endpoint is chosen. The UI must not imply successful delivery if no sending integration exists.

Acceptable first behavior:

- Form validates required fields.
- Submit button shows a clear disabled or explanatory state if sending is not configured.
- Direct phone and email remain the primary conversion paths.

## Error Handling

Because this is a static marketing site, runtime error handling is limited:

- Missing optional images should have a fallback visual treatment during implementation if files are unavailable.
- Metadata helpers should default to site-level title/description if page-specific values are missing.
- Contact form should prevent fake success states when no provider is configured.

## Testing And Verification

Implementation should be verified with:

- `npm run lint`
- `npm run build`
- Generated HTML or browser inspection confirming crawlable page content.
- Check that `sitemap.xml` contains all public routes.
- Check that `robots.txt` links to the sitemap.
- Check that robots policy does not accidentally block key search or AI citation bots.
- Check that each route has unique title and meta description.
- Check that JSON-LD appears in rendered HTML and contains current company details.
- Check that FAQ schema appears only where matching FAQ content is visible.
- Check that heading hierarchy is logical and each page has one `h1`.
- Check that important pages are reachable from homepage navigation or contextual links.
- Browser smoke test of homepage, service pages, and contact page.
- Responsive check for mobile and desktop layouts.
- Lighthouse or equivalent check for Core Web Vitals risk, especially LCP image, layout shift, and tap targets.

Optional external checks before launch:

- Google Rich Results Test for structured data.
- Schema Markup Validator.
- PageSpeed Insights.
- Google Search Console sitemap submission.
- Manual AI visibility baseline for key queries in Google AI Overviews, ChatGPT search, and Perplexity.

## Implementation Plan Requirements

The implementation plan should explicitly apply these three SEO lenses:

- `seo-audit`: map each route to crawlability, metadata, canonical, sitemap, robots, heading, internal-linking, image, mobile, and Core Web Vitals checks.
- `ai-seo`: include visible answer blocks, FAQ candidates, llms.txt consideration, AI-bot robots review, and schema validation using rendered output.
- `programmatic-seo`: avoid thin location pages in the first release, but keep data and routing flexible for future validated service-area pages.

## Out Of Scope For First Implementation

- Guaranteed search ranking improvements. The build can improve technical and content foundations, but ranking depends on competition, backlinks, reviews, Google Business Profile, crawl history, and ongoing content.
- Paid ads.
- Blog/CMS.
- Real form email delivery unless a provider is selected.
- New photography or final brand redesign.
- Google Business Profile setup.

## Open Assumptions

The following assumptions are approved for planning and can be adjusted before launch:

- Target geography: Vega, Haninge, Stockholm south, and Stockholms län.
- Current domain remains `https://eabyggdetalj.se`.
- Existing logo/certification/photos can be reused if asset files are available.
- Contact form sending integration is deferred.
- Copy can be rewritten and expanded for SEO while preserving business facts from the current page.
