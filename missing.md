# UTILIT PAGES MASIH KOSONG SEMUA

# PL: what is missing

Audit date: 25 December 2026. Based on reading the code and content files. Hugo has not been run, so nothing about rendering, build time or Lighthouse is verified.

## Fix first

| # | Problem | Effect | Fix |
|---|---|---|---|
| 1 | `scripts/build.py` deletes `content/`, `data/` and `static/thumbs/` before writing | Rerunning it destroys hand-written text and `draft: false` changes | Only create missing files; never overwrite edited ones |
| 2 | Theme never built with Hugo | Template errors may exist | Run `hugo server -D` and `hugo --minify` |
| 3 | No tool works; all 2,522 single pages have empty bodies | Nothing to publish or rank yet | Build tools and text, starting with wave W1 |
| 4 | Search index skips the 5 pages with no hub | They cannot be found by search | Change the filter in `layouts/index.json` |
| 5 | Same 5 pages get no related links and are on no hub: `/counter/`, `/scoreboard/`, `/vibrator/`, `/japanese/kana/`, `/calculator/percent/` | Orphan or near-orphan pages | Link them from the homepage and HTML sitemap |
| 6 | Ad units have no `data-ad-slot` | Manual AdSense units will not serve | Add one slot ID per position to `hugo.toml` |
| 7 | `[UZUPEŁNIJ]` placeholders on contact, privacy and terms pages, which are not drafts | They would go live | Add operator details |

## SEO

- **Breadcrumbs:** visible and JSON-LD breadcrumbs exist for hubs and singles. A single's middle crumb disappears while its hub is a draft. Visible breadcrumbs lack `<nav aria-label>` markup, and utility pages should be checked after the build.
- **Internal linking:** sidebar to hubs, hubs to singles, singles to up to 8 siblings. Missing: related hubs, subcategory links, curated popular tools, links inside body text. The HTML sitemap lists hubs only.
- **Meta descriptions:** one generic sentence pattern for every page. Write real ones per page. 1 is over 160 characters.
- **Titles:** 15 exceed 60 characters. 1,577 are under 25, so many could be more descriptive.
- **Social previews:** no `og:image` or Twitter card tags; PNG images are not generated.
- **Structured data:** no `Organization` logo, no `WebApplication` (add only when a tool works). `CollectionPage` has no item list.
- **Sitemap:** no `lastmod`.
- **404:** still outputs a canonical and has no `noindex`.
- **Content quality:** titles appear to follow pl.piliapp.com wording; time converter titles need a native Polish check.
- **Domain:** an Indonesian calculator domain is a weak match for Polish tools. Decide before launch.

## Design compared with the mockups

- Hub subcategory filter pills
- Homepage main search box and curated popular links
- Icons and tool counts on hub cards and sidebar
- Header links (About, Contact, Privacy)
- Emoji tile grid and copy buttons
- Tool interfaces, how-to and FAQ sections
- Second in-content ad positions (only one is present, plus rail and anchor)

## Performance and accessibility

- Core Web Vitals and Lighthouse not measured.
- `app.js` is not minified or fingerprinted; no cache or security headers.
- No skip link, no `aria-expanded` on the menu, no arrow-key navigation in search results.

## Files and legal

- Missing: `ads.txt`, web manifest, Apple touch icon.
- Before ads: set up a Google-certified consent message and update the privacy policy.
- Privacy policy is a short draft: add legal basis, retention period, hosting recipient. Have it checked.
- Not connected: Search Console, hosting and deployment settings.

## Already in place

Homepage, 12 hubs, 2,522 single pages, 5 utility pages, 404, canonical URLs (including paginated hubs), unique titles and H1s, `lang="pl"`, `robots.txt` setting, XML sitemap (Hugo default), 2,522 distinct SVG thumbnails.
