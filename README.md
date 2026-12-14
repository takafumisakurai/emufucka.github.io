# EMUFUCKA

The site is served as static HTML from the root of the repository. English pages keep their original URLs. Japanese URLs use the same path under /ja/.

## Build and check

Use Node.js 22+ and Python 3.9+. No package install or API access is required.

```sh
node scripts/build-site.mjs
node --test scripts/*.test.mjs
python3 scripts/check-site.py
sh scripts/check-aep-tags.sh
```

Edit the main content of the nine English landing pages in place. The builder maintains their document head, header and related links. The English home page supplies the shared social footer. Catalogue blocks marked in the HTML are generated from data/press.json and the Discogs data files. Keep the local cover files and artwork paths together. Update scripts/music-pages.mjs for release notes, credits and edition-specific dates, scripts/event-pages.mjs for performance features and scripts/ja-core.mjs for the Japanese landing pages. Use the original YouTube publication date when updating videoDates in scripts/build-site.mjs.

Commit the generated pages and sitemap with the sources. Check the production sitemap and the ProfilePage report after deployment. See [AI referral measurement](docs/ai-referral.md) for Adobe Analytics and data-layer behavior.
