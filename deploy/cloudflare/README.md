# Private preview on Cloudflare Pages + Access (prepared, NOT deployed)

Status: configuration ready for review. **Nothing has been created in Cloudflare and nothing is deployed.** Ranim approved preparing this configuration only (Milestone Review 01, item F). Deployment needs a separate, explicit approval of the final configuration below.

Cost: Cloudflare Pages free plan and Cloudflare Zero Trust free plan (up to 50 users). No paid services, no custom domain purchase.

## What gets deployed

Only `dist/` (set in `wrangler.toml`). `npm run check:dist` fails the build if `dist/` contains source maps, photos, archives, documents, source files, `.env` files, or anything from `docs/`, `reference/`, `scripts/`, `src/` or `e2e/`, and it checks that every HTML page has the `noindex` meta tag and no inline scripts. The menu reference photos are never inside the project folder that is built, and `.gitignore` keeps them out of git.

## Hostnames that must be protected

| Hostname                                  | What it is                                                      | Protection                                                           |
| ----------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------- |
| `menu-demo-preview.pages.dev`   | Production deployment of the Pages project                      | Access application 1                                                 |
| `*.menu-demo-preview.pages.dev` | Every preview and branch deployment (`<hash>.` and `<branch>.`) | Access application 2 (and Pages "Enable access policy" for previews) |

There is no custom domain. If one is added later, it needs its own Access application before DNS is pointed at Pages.

## Access policy (strict allowlist)

Defined in [`access-apps.json`](access-apps.json):

- Login method: One-time PIN to email only.
- Allow rule: **named email addresses only**. No email-domain rules, no "Everyone", no service tokens, no bypass rules.
- Everyone else is denied by default.
- Session length 24 hours; cookies HttpOnly, SameSite=Lax.

Ranim must supply the reviewer email list. It is not stored in this repository; it is entered directly in the Cloudflare dashboard.

## Security headers and noindex

`public/_headers` is copied into `dist/` and applied by Pages to every response: strict CSP (`'self'` only, no inline scripts), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `X-Robots-Tag: noindex, nofollow`, and immutable caching for hashed assets. Every page also has `<meta name="robots" content="noindex, nofollow">` and `robots.txt` disallows everything. **These only discourage indexing; Access is what keeps people out.**

Unknown URLs are served from `404.html` with HTTP 404 (there is no SPA catch-all in `_redirects`, because every valid page is prerendered).

## Steps once approved (in this order)

1. In Zero Trust, enable One-time PIN as the only login method.
2. Create both Access applications and the policy from `access-apps.json`, with the real reviewer emails.
3. Create the Pages project `menu-demo-preview` with **Direct Upload** (no Git integration, so no automatic deployments from GitHub). In Pages settings, turn on "Enable access policy" for preview deployments.
4. Before the first upload, confirm with `scripts/verify-private-preview.sh` that the empty hostnames already redirect to Access.
5. `npm run build && npm run check:dist`, then `npx wrangler pages deploy dist --project-name menu-demo-preview --branch main`.
6. From a browser or machine that is not signed in, run `scripts/verify-private-preview.sh` against the production hostname and the preview URL that wrangler prints. Every URL must redirect to `*.cloudflareaccess.com` (or return 401/403) with no menu text in the body.
7. Sign in as an allowed reviewer and check the response headers on `/tr` and on one asset.
8. Record the results in `docs/TEST-RESULTS.md`.

Rollback: delete the Pages project (the Access applications can stay and protect nothing).

## Approval needed from Ranim

1. Approve this configuration: project name, the two protected hostnames, One-time PIN login, the 24-hour session.
2. Provide the reviewer email allowlist (entered directly in Cloudflare, not sent through chat or stored in git).
3. Decide who holds the Cloudflare account. It should be NemoTech's own account. Claude has no Cloudflare access, so Ranim (or a NemoTech admin) performs steps 1 to 3, or grants a scoped API token for steps 5 and 6 only.
4. Confirm that transcribed, unverified prices may be shown to those reviewers.
5. Give the final go-ahead to deploy.
