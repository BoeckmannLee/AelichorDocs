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
- `docs/stylized-liquid-toolkit/`: 28 migrated manual pages plus a downloads page.
- `static/downloads/stylized-liquid-toolkit/`: offline manual, original Markdown ZIP, material inventory, manifest, and texture provenance.
- `sidebars.ts`: product groups and chapter order.

To add a product, create its own directory under `docs/`, add a category in `sidebars.ts`, add it to `docs/products.md` and the homepage, and add its navbar entry in `docusaurus.config.ts`.

## Migration provenance

The Stylized Liquid Toolkit 1.0.1 documentation was copied from the existing ChatGPT Site's local source at `sites/stylized-liquid-toolkit-docs/dist` in the StylizedLiquidUI workspace. That working copy contains the November 21, 2026 reviewed updates, including Niagara bubbles, beyond the last published Site snapshot. All 28 Markdown pages were retained. Navigation links were adapted to Docusaurus; technical tables, API identifiers, defaults, product links, and notices were preserved.

The offline manual, inventory, manifest, and texture provenance remain byte-for-byte copies of that reviewed source. The ZIP packages the original source files without content changes. `migration/stylized-liquid-toolkit.json` records source hashes and destination paths. The ChatGPT Site remains available during the transition.
