# SEO

The sitemap, the home page metadata, the Open Graph image, and the RSS feed are how a crawler learns the site.

## Sub-features

- `seo-sitemap` lists the public routes.
- `seo-metadata` exposes the home title and Open Graph title.
- `seo-og-image` serves the image named by that metadata.
- `seo-rss` serves the RSS feed of published posts at `/rss.xml`. `/rss` serves the same document.

## How to get to it (user POV)

- Open `/sitemap.xml`.
- Open `/` and view the page title and the social preview image.
- Open `/rss.xml`, the feed that the page head links. `/rss` serves the same document.

## Driving it with verify-robcrock

Preconditions:

- `doctor` prints `"ok": true`.

- **Resolve discovery files.** Run `node .cursor/skills/verify-robcrock/verify-robcrock.mjs check-links > .cursor/skills/verify-robcrock/artifacts/seo/check-links.json`. The JSON `sitemap.ok` is true, and `sitemap.paths` includes `/`, `/posts`, and `/posts/hiding-scrollbars-in-tailwind`.
- **Resolve metadata.** In that same JSON, `metadata.ok` is true, `metadata.title` contains Robert Crocker, and `metadata.ogImageStatus` is 200 with an image content type.
- **Resolve the feed.** In that same JSON, `rss.ok` is true and `rss.resolved` ends in `/rss.xml`. In `rss.tried`, the local `/rss.xml` and `/rss` entries both have `ok` true and an `application/rss+xml` content type.
- **Proof.** Keep `artifacts/seo/check-links.json`. A passing feature has `"ok": true` for the command and for `rss`.

## Gotchas

- The command exits 1 when any of links, sitemap, RSS, or metadata fails. Read the fields. A failed feed does not mean the sitemap failed.
- The page head links the feed as `https://robcrock.com/rss.xml`, because `metadataBase` is the production host. `check-links` requests that advertised URL on the public host before it tries the local paths. When `rss.resolved` is the public URL, read the local `/rss.xml` and `/rss` entries in `rss.tried` for the local result. A failed public request does not fail the command when a local feed succeeds.
- `metadataBase` is `https://robcrock.com`, so `og:image` is declared on that host. The CLI requests the same path on the local server. A failure of the public host is not the local check.
- `check-links` also requests every sitemap URL and same-origin link on those pages. It rewrites those `https://robcrock.com` URLs to the local origin. Links to other `http` and `https` hosts are counted and not fetched. `mailto` links are skipped.
- `/robots.txt` points crawlers at the production sitemap. This recipe checks `/sitemap.xml` on the local server.
