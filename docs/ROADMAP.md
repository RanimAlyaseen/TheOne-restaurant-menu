# Roadmap

## Milestones

| #   | Milestone                                                              | Status                                                             |
| --- | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| M0  | Read the brief and the 15 menu photos                                  | Done                                                               |
| M1  | Menu dataset (187 items, TR/EN/AR, source-traced) and review sheet     | Done, needs restaurant verification                                |
| M2  | UX strategy, two visual directions, design system                      | Done (Direction A built)                                           |
| M3  | Architecture, ADRs, BRD, PRD, SRS, security, test plan                 | Done                                                               |
| M4  | Customer preview app with tests                                        | Done, not deployed                                                 |
| M5  | Private preview deployment (Cloudflare Pages behind Cloudflare Access) | Configuration prepared; **deployment needs approval**              |
| M6  | Translation review and price verification with the restaurant          | Waiting on restaurant                                              |
| M7  | Usability test (5 to 8 guests per language)                            | Planned                                                            |
| M8  | Performance: prerender pages to meet LCP ≤ 2.5 s                       | Done (ADR-013), measured in the lab                                |
| M8b | Milestone Review 01 corrections                                        | Done, except the CI run (waiting for GitHub Actions to be enabled) |
| M9  | Release 2: menu API, staff admin, photos, custom domain, QR codes      | **Needs approval and a contract**                                  |

## Waiting for approval or information

1. **Deployment:** private preview on Cloudflare Pages behind Cloudflare Access (free tier, no purchase). Not started.
2. **Prices:** may transcribed prices be shown to anyone outside NemoTech, and who at the restaurant verifies them?
3. **Missing content:** soft-drinks page, branch address, phone, hours, Wi-Fi, Google review link.
4. **Translations:** native review of all items, starting with the 20 flagged ones.
5. **Brand:** permission to use the official logo and photos.
6. **Release 2 backend:** do not build until approved.

## Backlog

- Major upgrades, each as its own change: React Router 8, ESLint 10, TypeScript 7.
- Field performance data (Real User Monitoring) after deployment, only with consent.

- Firefox and Safari test runs in CI.
- Print-friendly QR table card.
- Dietary tags once the kitchen provides them.
