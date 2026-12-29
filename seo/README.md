# SEO on wow.onl

How search metadata works in this project, what to check, and what has to be set outside the code.

## How a page gets its metadata

Every public page ends with two lines:

```tsx
export const generateMetadata = withPageSeo('/about', pageMetadata)
export default withPageSchema(AboutPage, generateMetadata)
```

- `pageMetadata` returns only the page's own title and description, usually from Strapi.
- `withPageSeo` (`lib/seo/page-seo.ts`) adds the canonical, hreflang, Open Graph, Twitter card and robots. The first argument is the **public** path without the language, for example `/marketing`, not the folder name `wowmarketing`.
- `withPageSchema` (`components/seo/withPageSchema.tsx`) adds the structured data, built from the same title and description.

Never set a canonical, `og:url` or languages in `app/[locale]/layout.tsx`: every page would inherit them.

| File in `lib/seo` | What it decides |
| --- | --- |
| `public-routes.ts` | Page files that go into the sitemap. Add a line for each new page. |
| `sitemap-entries.ts` | Blog posts, case studies, careers and events from Strapi, added automatically (refreshed hourly). |
| `page-policy.ts` | Pages kept out of search: theme demos, private pages, placeholders. |
| `translation-status.ts` | Pages whose French address still shows English. Remove a line once the French text is live. |
| `moved-paths.ts` | Old address → new address, as a permanent redirect. |
| `page-copy.ts` | Titles and descriptions for pages without an SEO entry in Strapi. Strapi always wins. |
| `structured-data.ts` | Organization, WebSite, WebPage, BreadcrumbList, Service, Brand, FAQPage and Article data. |

## Audit

```bash
npm run seo:audit                                   # the three live sites
npm run seo:audit -- --base http://localhost:3000   # a local production build (npm run build && npm start)
npm run seo:audit -- --json report.json             # save every finding
```

The script only reads. It exits with 1 when it finds an error. Warnings need a person to judge them.

## Settings in Vercel

| Variable | Value | Needed |
| --- | --- | --- |
| `SITE_URL` | `https://wow.onl` | Yes. `https://www.wow.onl` still works, the code corrects it. |
| `NEXT_PUBLIC_SITE_URL` | `https://wow.onl` | Yes |
| `GOOGLE_SITE_VERIFICATION` | code from Search Console | Only for verification by meta tag |
| `BING_SITE_VERIFICATION` | code from Bing Webmaster Tools | Only for verification by meta tag |

In **Settings → Domains**, `www.wow.onl` redirects to `wow.onl` with a temporary 307. Edit it and choose **308 Permanent Redirect**.

## Google Search Console

1. Open https://search.google.com/search-console and add a property of type **Domain** with `wow.onl`. It covers `help.` and `support.` too.
2. Add the TXT record it shows to the DNS of `wow.onl`, then press **Verify**.
3. Under **Sitemaps**, submit `https://wow.onl/sitemap.xml` and `https://help.wow.onl/sitemap.xml`.
4. With **URL inspection**, request indexing for the two home pages, `/en-US/services` and `/en-US/blog`.
5. After one or two weeks, look at **Pages** (reasons for not being indexed) and **Core Web Vitals** (real visitors).

## Bing Webmaster Tools

1. Open https://www.bing.com/webmasters and choose **Import from Google Search Console**, or add `https://wow.onl` by hand.
2. Submit the same two sitemaps. ChatGPT search and Copilot also use Bing's index.

## Google Business Profile

Only for a location where customers can really visit or that serves an area. Confirm that the address in the footer is correct before creating it, and use exactly the same name, address and phone number.

## AI search

`robots.txt` allows `OAI-SearchBot`, the crawler for ChatGPT search. Crawlers that collect training data (`GPTBot`, `Google-Extended`, `CCBot`, `ClaudeBot`) have no rule of their own, so they follow the general rule and are allowed, as before. Blocking them is a company decision; add a group in `app/robots.ts`.

`/llms.txt` is optional. No search engine or AI service promises to read it.
