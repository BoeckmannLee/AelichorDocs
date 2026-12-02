# Aelichor Workshop documentation

Docusaurus home for Aelichor Workshop products on Fab. Requires Node.js 20 or later.

```sh
npm ci
npm start
```

Open the Local URL printed by Docusaurus (normally http://localhost:3000/AelichorDocs/).

```sh
npm run typecheck
npm run build
npm run serve
```

`build/` is the deployable static site. Broken page links, Markdown links, and anchors fail the build.

## Production configuration

The existing GitHub Pages configuration is preserved: `https://boeckmannlee.github.io/AelichorDocs/`, repository `BoeckmannLee/AelichorDocs`. Builds include canonical URLs and a sitemap for that destination. This migration only changes the local checkout; publishing is a separate step.

To use a different host, set `SITE_URL` to its origin and `BASE_URL` to its path with leading and trailing slashes. For example, to build at a custom domain's root (replace the example domain before running):

```powershell
$env:SITE_URL = 'https://docs.example.com'
$env:BASE_URL = '/'
npm run build
```

## Content

- `docs/products.md`: product index.
- `docs/world-navigation-toolkit/`: 21 source-checked guides covering installation, maps, markers, compass, fog, proxies, pings, multiplayer, API, packaging, and support.
- `static/downloads/world-navigation-toolkit/`: searchable offline manual, documentation ZIP, original asset notice, and demo dependency mapping.
- `docs/aelichor-cheat-toolkit/`: 20 pages covering setup, K hotkey, menu usage, settings, console commands, integration, troubleshooting, and release references.
- `static/downloads/aelichor-cheat-toolkit/`: offline HTML manual, Markdown ZIP, and third-party notices.
- `docs/stylized-liquid-toolkit/`: 28 migrated manual pages plus a downloads page.
- `static/downloads/stylized-liquid-toolkit/`: offline manual, original Markdown ZIP, material inventory, manifest, and texture provenance.
- `sidebars.ts`: product groups and chapter order.

The searchable offline manual opens at `downloads/stylized-liquid-toolkit/manual/`. Its `index.html` is an unchanged copy of `Manual.html`, using a directory URL that works with both GitHub Pages and the Docusaurus preview server. The original filename remains available in the offline ZIP.

To add a product, create its own directory under `docs/`, add a category in `sidebars.ts`, add it to `docs/products.md` and the homepage, and add its navbar entry in `docusaurus.config.ts`.

## Migration provenance

The Stylized Liquid Toolkit 1.0.1 documentation was copied from the existing ChatGPT Site's local source at `sites/stylized-liquid-toolkit-docs/dist` in the StylizedLiquidUI workspace. That working copy contains the November 21, 2026 reviewed updates, including Niagara bubbles, beyond the last published Site snapshot. All 28 Markdown pages were retained. Navigation links were adapted to Docusaurus; technical tables, API identifiers, defaults, product links, and notices were preserved.

The offline manual, inventory, manifest, and texture provenance remain byte-for-byte copies of that reviewed source. The ZIP packages the original source files without content changes. `migration/stylized-liquid-toolkit.json` records source hashes and destination paths. The ChatGPT Site remains available during the transition.


The Cheat Toolkit documentation was added to this checkout on December 2, 2026 from the reviewed `C:\Users\Lee Boeckmann\aelichor-workshop` working copy. It includes the requested **K** menu hotkey correction in online pages, configuration examples, the HTML manual, and the ZIP. The underlying release documentation covers version 1.0.0, UE 5.7/5.8, and Win64. Publisher workflows and historical verification reports retain their stated scope.

The Cheat Toolkit manual uses `downloads/aelichor-cheat-toolkit/manual/` for browser navigation; `Manual.html` remains available and is included in the offline ZIP. All product links use Docusaurus base-URL handling for the configured `/AelichorDocs/` deployment. `migration/aelichor-cheat-toolkit.json` records the imported source and downloadable file hashes. Publication remains a separate step.

World Navigation Toolkit 1.0.0 documentation was added to this checkout on December 2, 2026 from the source selected by `C:\RockUnreal\MapToolkit\ProductSubmission\LATEST-SUBMISSION.json`: archive revision 5 / content revision 2, tested on UE 5.8.4 and Win64. The 21 website chapters expand the previously reviewed release guides, with current dependency, copyright, and archive-verification updates. They distinguish generic HUD setup from showcase setup, local exploration from replication, and the source plugin from the separate companion application.

The original release text documentation remains byte-for-byte in the documentation ZIP. The searchable manual is generated from the website chapters and embeds the included lab image for offline use. Browser navigation uses `downloads/world-navigation-toolkit/manual/`; `Manual.html` remains available for saving and in the ZIP. `migration/world-navigation-toolkit.json` records source and destination hashes, revisions, and provenance. The homepage, product index, navbar, footer, and sidebar include the product, with links and images using the configured `/AelichorDocs/` base URL. The existing GitHub Pages configuration is preserved; publication is a separate step.
