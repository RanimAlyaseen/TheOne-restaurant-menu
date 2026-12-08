# Security

Scope: Release 1 preview (static, read-only, not deployed) and the requirements Release 2 must meet before it goes live.

## Threat model (Release 1)

| Asset                   | Threat                               | Control                                                                                                           | Residual risk                           |
| ----------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Menu content and prices | Tampering in transit                 | HTTPS only (host-enforced), HSTS once on a custom domain                                                          | Low after deployment                    |
| Menu content and prices | Wrong data published                 | Source tracing per item, data tests, restaurant sign-off before launch                                            | Medium until sign-off                   |
| Guests' browsers        | XSS via content                      | No `dangerouslySetInnerHTML` (lint rule), React escaping, strict CSP `script-src 'self'`                          | Low                                     |
| Guests' browsers        | Clickjacking                         | `X-Frame-Options: DENY`, `frame-ancestors 'none'`                                                                 | Low                                     |
| Guests' privacy         | Tracking                             | No cookies, analytics or third-party requests; search text never leaves the device; only localStorage `bm.locale` | Low                                     |
| External links          | Open redirect or `javascript:` links | `safeExternalUrl` allows `https:` only; `rel="noopener noreferrer"`                                               | Low                                     |
| Restaurant brand        | Unapproved public exposure           | Not deployed; "concept" banner; `noindex`; no logo or photos                                                      | Medium if a link leaks after deployment |
| Supply chain            | Malicious dependency                 | Lockfile, `npm audit` (0 vulnerabilities on 2026-12-08), few runtime dependencies (React, React Router, fonts)    | Low to medium                           |
| Reference photos        | Leaking internal material            | Photos kept out of git (`.gitignore`) and out of `dist/` (checked)                                                | Low                                     |

## `noindex` is not access control

`noindex`, `X-Robots-Tag` and `robots.txt` only ask search engines not to list the site. Anyone with the link can still open it. If the preview must be private, put it behind an access gate such as Cloudflare Access (email one-time code for named reviewers). This needs Ranim's approval and is listed in [ROADMAP.md](ROADMAP.md).

## Headers (`public/_headers`)

- `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests`
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation, payment, USB and interest-cohort off), `Cross-Origin-Opener-Policy: same-origin`, `X-Frame-Options: DENY`, `X-Robots-Tag: noindex, nofollow`.
- Assets are never inlined (`assetsInlineLimit: 0`, ADR-012), so fonts load under `font-src 'self'`.

Evidence: a local server sending the same CSP was opened in Chrome on 6 routes with 0 CSP or console errors, and all three font families loaded. The headers have not been checked on a real host yet.

## Private preview (prepared, not applied)

See [`deploy/cloudflare/README.md`](../deploy/cloudflare/README.md) and ADR-015. Cloudflare Access protects both the production `pages.dev` hostname and every `*.` preview hostname. Login is by email one-time PIN, and only named emails are allowed. The Pages project uses Direct Upload, so a push to GitHub can never publish the site. `scripts/verify-private-preview.sh` proves that anonymous requests are redirected to Access and that the response body contains no menu content. That check can only run after an approved deployment.

## CI supply chain

- GitHub Actions are pinned to full commit SHAs (`actions/checkout`, `actions/setup-node`, `actions/upload-artifact`), with the version tag in a comment. Tags can be moved; SHAs cannot.
- The workflow has `permissions: contents: read` and uses `persist-credentials: false`. It has no secrets and no deployment step.
- `npm ci` installs from the lockfile.

## Dependency review (2026-12-08)

- `npm audit`: 0 vulnerabilities.
- Runtime dependencies: React 19.3.1, React DOM 19.3.1, React Router 7.18.7 (with `cookie` and `set-cookie-parser`), and `scheduler`, all MIT; three Fontsource font packages under OFL-1.1, which permits self-hosting.
- Newer major versions exist (React Router 8, ESLint 10, TypeScript 7). They are not adopted in this milestone because majors need their own review; see ROADMAP.

## Build checks performed

- `npm run check:dist` runs after every build and in CI. It fails on source maps, any photo or archive, docs/CSV/source files, `.env` files, missing security headers, any HTML page without `noindex`, or inline scripts. Last result: 616 files, 590 HTML pages, 5.3 MB, passed.
- No secrets or `.env` files; no `eval` or `dangerouslySetInnerHTML` in the bundle.
- The only external URLs in the bundle are library strings (React error links), and none are requested at runtime.

## Release 2 requirements (before any backend goes live)

Based on OWASP ASVS 5.0 level 1, with level 2 for the admin area:

1. Managed authentication for staff (for example Cloudflare Access or a managed identity provider), MFA for owners, no home-made password storage.
2. Role-based authorisation checked on the server for every write.
3. Input validation with a schema on every API write; prices as integers in kuruş.
4. Audit log of every price and content change (who, when, before and after).
5. Rate limiting on the public read API.
6. Secrets only in the host's secret store; never in the repository.
7. Image uploads: type and size checks, re-encoding, stripped metadata.
8. Backups of the database and a tested restore.
9. Dependency updates (Dependabot or Renovate) and CI audit gate.
10. Privacy notice (KVKK) before any analytics or personal data.

## Reporting

Security issues: contact NemoTech (Ranim) directly. Do not open a public issue.
