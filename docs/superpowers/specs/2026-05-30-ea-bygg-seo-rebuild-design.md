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

Each page should have:

- One unique `h1`.
- Unique `title` and `description` metadata.
- Canonical URL.
- Open Graph metadata.
- Clear internal links to related pages.
- Swedish copy with natural local search terms.
- Descriptive image alt text.

Global SEO files and data:

- `app/sitemap.ts` for all public routes.
- `app/robots.ts` allowing public crawling and linking to the sitemap.
- Site-wide metadata defaults in `app/layout.tsx`.
- Swedish document language: `lang="sv"`.
- JSON-LD rendered as `application/ld+json`.

Structured data:

- Use `LocalBusiness` or a construction-focused subtype compatible with Schema.org, such as `HomeAndConstructionBusiness`.
- Include business name, URL, logo, phone, email, address, area served, sameAs Instagram link, and organization number where appropriate.
- Keep JSON-LD generated from centralized company data so public details stay consistent.

SEO writing guidance:

- Write for Swedish customers first; do not keyword stuff.
- Use local modifiers naturally: Vega, Haninge, Stockholm, Stockholms län.
- Use service terms naturally: byggföretag, byggfirma, snickare, renovering, ombyggnad, totalentreprenad.
- Add FAQ content only where it answers real customer questions and supports search intent.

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
- Check that each route has unique title and meta description.
- Check that JSON-LD appears in rendered HTML and contains current company details.
- Browser smoke test of homepage, service pages, and contact page.
- Responsive check for mobile and desktop layouts.

Optional external checks before launch:

- Google Rich Results Test for structured data.
- Schema Markup Validator.
- PageSpeed Insights.
- Google Search Console sitemap submission.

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
