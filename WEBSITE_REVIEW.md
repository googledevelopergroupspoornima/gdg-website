# Website review

## Scope

Local review of the current React frontend at `http://localhost:5173` on 2026-11-30. This is not a penetration test or a production-security certification. No production deployment, database, or authentication service was available to audit.

## Changes made

- Fixed narrow-screen overflow in the hero, card grids, About tiles, team filters, chapter dropdown, and event details. The two-column About tiles stack below 480px.
- Increased key phone touch targets, constrained the mobile menu height, and used 16px contact-form inputs to avoid automatic zoom in mobile browsers.
- Added Escape/focus handling to mobile navigation and keyboard navigation to the chapter dropdown.
- Added focus trapping, focus restoration, scroll locking, and body-level portals for dialogs. Fixed command-palette Enter handling so the close button cannot accidentally navigate.
- Corrected bookmark-filter memoization and the render-time copyright-year lint warning.
- Preserved the hero design, preloader, and continuous scrolling cards, including hover and manual pause behavior.

## Security and correctness findings

| Finding | Result |
| --- | --- |
| Admin access depended on a user-editable session-storage flag | Removed the flag-based access path. Admin routes now remain closed and sign-in fields are disabled until real authentication is integrated. Previously this exposed placeholder UI, not a verified live backend. |
| Contact demo claimed a message had been received without sending it | Submission now explicitly says nothing was sent, with matching demo button text. Validation still works. |
| Blog detail lookup did not exclude drafts | Public lookup now requires published status. This prevents accidental route display, **not** disclosure of data bundled in JavaScript. Private drafts must stay on a protected backend. |
| Environment files were not explicitly excluded from Git | Added ignore rules for local environment files, while allowing an example file. This does not remove previously committed secrets or make client-side `VITE_*` values private. |
| Dependency vulnerabilities | `npm audit --json` reported 0 known vulnerabilities at review time. |

## Verification

- `npm run build`: passed.
- `npm run lint`: passed without reported warnings or errors.
- Editor diagnostics: no errors found.
- `git diff --check`: passed; Git reported only line-ending conversion notices.
- Browser layout checks at 320px, 768px, and 1280px: Home, About, Events, one populated event detail, Team, Gallery, Blog, Contact, Admin Login, generic 404, missing-event, and missing-article routes. No overflow was detected in the checked content elements; intentionally clipped marquee tracks were excluded. No uncaught page errors occurred during that sweep.
- Additional 375px interaction checks: mobile menu opening/Escape/focus restoration/navigation, chapter dropdown focus and Escape, command palette search/no-results/keyboard close, bookmarks and Saved filtering, reload persistence, and contact validation/demo completion.
- All seven admin routes redirected to login even with forged admin session-storage flags. Test flags were restored afterward.
- An isolated in-memory test verified that draft lookup fails and published lookup succeeds.
- Both Home and About marquees moved, paused on hover, paused via the button, and resumed.

## Remaining work before production

- Add real server-verified authentication and authorization for every admin API and storage operation. A client route guard is not a security boundary. Admin editing and uploads are still placeholders.
- Implement contact delivery with server-side validation, abuse protection, and appropriate data handling. The current form remains a demo.
- Verify production HTTPS, security headers, content-security policy, SPA routing, database/storage permissions, and secret handling against the chosen host. Local Vite responses do not establish production security.
- Test on actual iOS Safari and Android devices. Browser viewport checks are useful but are not physical-device testing.
- Blog and Gallery currently contain no published content. Their empty/missing states were exercised; populated article rendering and the image modal need real-content browser testing. Dialog code was reviewed and updated.
- Existing forced animation behavior for OS reduced-motion settings was preserved to avoid changing the requested design. Full reduced-motion support remains an accessibility follow-up.
- Third-party sites and social destinations were not exhaustively checked for availability or audited.

Changes are local; this review did not commit, push, or deploy them.
