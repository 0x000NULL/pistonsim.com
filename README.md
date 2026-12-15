# pistonsim.com

Source of https://pistonsim.com/, the website of the PISTON engine simulator: a free, physics-based engine simulator and virtual dyno for 64-bit Windows.

The simulator itself is not in this repository. Report PISTON bugs and request features at https://github.com/pistonsim/piston/issues, or email support@pistonsim.com.

## Stack

- Next.js 15 (App Router) as a static export (`output: 'export'`, trailing slashes), React 18, TypeScript, Tailwind CSS
- Jest for unit tests, Playwright for end-to-end tests
- Cloudflare Pages for hosting; `functions/api/newsletter.ts` is the one Pages Function (the mailing list, and the /shops/ application form emailed to support@pistonsim.com, both through Resend)

## Develop

Node 24.

```bash
npm ci
npm run dev            # http://localhost:3000
npm run build          # static site in out/
npm test               # Jest
npx playwright install chromium firefox webkit   # once
npm run test:e2e       # Playwright; starts the dev server
npm run lint
npm run type-check
npm run format:check
```

## Where the facts live

Pages read product facts from one place each, so a release changes them in one commit:

- `lib/release.ts`: the current release (version, date, files, sizes, SHA-256), what it bundles, its accuracy figures, the publisher, and the fixed texts the pages share (the definition, the free answer, the accuracy paragraph, the platform line).
- `content/legal/EULA-<version>.md`: the end-user licence from the release package, byte for byte. /license/ renders it.
- `content/docs/<version>/`: the user guide and physics reference from the release package, and the output of `bin\piston.exe --help-all` and `parts --help-all`. `lib/docs.ts` lists the /docs/ pages built from them; the Markdown is rendered at build time (`lib/markdown.ts`). Where the site's copy differs from the package, the pull request that changed it lists each edit.
- `lib/faq.ts`: the FAQ answers, used by /faq/ and its FAQPage markup.
- `lib/accuracy.generated.json`: the accuracy report shipped in the release, parsed by `scripts/release-facts.mjs`. /docs/accuracy/ renders it, and `node scripts/accuracy-csv.mjs` writes its CSV to `public/data/`.
- `lib/engines.generated.json`: for each engine in that report, its configuration file, geometry, cam timing and reference source, written by `node scripts/engine-facts.mjs <unzipped release folder>` from `data/validation/fleet_reference.csv` and `data/engines/` in the release.
- `public/downloads/<version>/`: the release files. Never overwrite a file in an existing version folder.
- `public/_redirects`: `/downloads/latest/PISTON-win64.exe` and `.zip`, and their `.sha256` files, redirect (302) to the current version's files.

## Publishing a release

Add the new version folder under `public/downloads/` and keep the old ones. In the commit that moves `lib/release.ts` to the new version, point the four `/downloads/latest/` lines in `public/_redirects` at the new files; `npm test` fails until they agree.

## Deploy

Cloudflare Pages builds every push: `main` is production, and other branches get preview URLs that carry `X-Robots-Tag: noindex`. The build command is `npm run build` and the output directory is `out`.

`public/_headers` sets the security and cache headers, and `public/robots.txt` is static. After a production deploy that changes page text, run `node scripts/indexnow.mjs`.

GitHub Actions (`.github/workflows/site.yml`) runs the checks above and Playwright on every pull request and push to `main`, and fails when `lib/accuracy.generated.json` or the EULA no longer match the release ZIP. Every day it runs `bash scripts/check-live.sh`, which checks the production settings no build can see: the redirects, HSTS, robots.txt, the download headers, security.txt and the CSP.

## Licence

© Fimil, Inc. All rights reserved.
