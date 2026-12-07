# Security Audit & Policy

Last audit: 2026-12-07 · Scope: this repository (React/Vite static site, no backend)

This site is a **static frontend**: there is no server of its own, no database,
no user accounts, and no stored passwords. Several checklist items below are
therefore “not applicable” by design — they are listed explicitly so nobody
adds fake client-side versions of them (fake auth/hashing in the browser
would be *less* secure, not more).

## How to deploy the protections

Security headers ship in two equivalent files — keep them in sync:

- `public/_headers` + `public/_redirects` — Netlify / Cloudflare Pages
- `vercel.json` — Vercel

Vite's dev/preview server applies a subset (no CSP, which would break HMR)
via `server.headers` / `preview.headers` in `vite.config.ts`.

## Checklist results

| # | Item | Result |
|---|------|--------|
| 1 | Hide API keys | ✅ Verified. No keys in code, env files, or git history. `.env.example` documents the rule: anything `VITE_*` is public in the bundle and must never hold a secret. The events API used (`gdg.community.dev`) is public and needs no key. |
| 2 | Protect admin routes | ✅ Fail-closed before and after. `AdminLayout` hard-redirects to `/admin/login` (`isAuthenticated = false`) and the login form is disabled — no fake auth. Admin pages are now lazy-loaded chunks, the public footer no longer links to `/admin`, `robots.txt` disallows `/admin/`, and response headers send `X-Robots-Tag: noindex` for `/admin/*`. Real admin access requires backend auth (e.g. Supabase) — see Residual risks. |
| 3 | Users access own data | N/A server-side (no accounts/data). Per-visitor `localStorage` only holds that visitor's own bookmarks and gallery uploads, read only in their own browser. Gallery storage is now shape-validated (`src/hooks/useGallery.ts`). |
| 4 | Block XSS | ✅ No `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `document.write` anywhere in `src/`. All rendering is React text (auto-escaped). Official GDG event HTML is stripped to plain text before rendering. CSP `script-src 'self'` adds defence-in-depth (preloader script was moved to `/preloader.js`). |
| 5 | Check CORS settings | ✅ This app only *consumes* a public API (`Access-Control-Allow-Origin: *`, no credentials/cookies sent). It serves no API of its own, so no CORS policy of its own to misconfigure. CSP `connect-src` restricts fetches to this origin + the GDG API. |
| 6 | Check env variables | ✅ No `import.meta.env`/`process.env` usage in `src/`; no `.env` files on disk or tracked. `.gitignore` already covers `.env*` (except the empty `.env.example`). |
| 7 | Proper authentication | N/A until a backend exists. Admin login is intentionally disabled rather than simulated. Joining a real backend (Supabase/Auth.js/etc.) with server-side session checks is the correct next step if admin editing is ever needed. |
| 8 | Sanitize forms | ✅ There is no working form to sanitize: the contact page uses `mailto:` links (no submission endpoint), the admin login is disabled, and search inputs render only as React text. Gallery uploads are re-encoded through a canvas (EXIF/GPS dropped, output is a fresh JPEG data URL). |
| 9 | Rate limiting | N/A — no server endpoints exist to rate-limit. Events API calls are cached for 5 minutes in-memory. If a backend/form endpoint is added later, rate-limit it there (and/or at the host/CDN). |
| 10 | Security headers | ✅ Fixed. CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (+ `frame-ancestors 'none'`), `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` ship via `public/_headers` / `vercel.json`. |
| 11 | Debug mode | ✅ Production build explicitly sets `sourcemap: false`; zero `console.*` calls in `src/`; no debug endpoints. Dev mode is local-only by construction. |
| 12 | Unused packages | ✅ Verified. Every runtime dependency is imported in `src/`; `typescript`/`oxlint` are used by the build/lint scripts; type packages are compile-time only. Nothing removed. |
| 13 | Secure database | N/A — there is no database. Content is static files in this repo; visitor data never leaves the visitor's browser. |
| 14 | Secrets in git history | ✅ Scanned all history (single initial commit) for AWS/GitHub/OpenAI keys, private-key blocks, and `api_key=` assignments: **0 hits**. Nothing tracked matches `.env`, `dist/`, `node_modules`, `*.pem`, or credential files (76 tracked files). |
| 15 | Update dependencies | ✅ `npm update` applied within declared ranges (tailwind, vite, react-router, lucide-react, types…). `npm audit`: **0 vulnerabilities** before and after. Two deliberate pins: `@types/node` stays on 24.x (types-only dev dependency), and `oxlint` is pinned to 1.90.0 because the 1.97 native binary is blocked by Windows Application Control on the audit machine (dev-only linter, no production impact). |
| 16 | Check exposed files | ✅ `public/` contains only images, icons, `robots.txt`, `preloader.js`, `_headers`, `_redirects`. No env files, backups, `.git`, or build artefacts are served/tracked. |
| 17 | Hash passwords | N/A — no passwords are collected or stored anywhere. Future backend auth must hash server-side (never in the frontend). |
| 18 | Full security audit | ✅ This document. Re-run: `npm audit`, secret-pattern `git log -p` scan, and grep for `dangerouslySetInnerHTML\|eval(\|console.` before each release. |

## Other findings fixed during the audit

- **Right-click blocker removed** (`App.tsx`): blocking `contextmenu` provided
  no security (view-source/devtools unaffected) and harmed accessibility.
- **Gallery `localStorage` parsing hardened**: stored uploads are now
  shape- and source-validated instead of cast-blindly.
- **Preloader inline script externalised** to `/preloader.js` so CSP
  `script-src 'self'` can apply.

## Residual risks & recommendations

1. **Admin requires a backend for real use.** The admin UI ships as static
   code but is fail-closed and its data is the same public content. Do not
   “fix” this with a client-side password check — that would be theatre.
   Connect Supabase (or similar) and verify sessions server-side first.
2. **Personal email addresses on the Contact page** (`ContactPage.tsx`) are
   published intentionally for outreach, but they are harvestable by spam
   bots. Consider keeping only the official `dsc@poornima.edu.in` mailbox.
3. **CSP `style-src 'unsafe-inline'`** remains because the preloader
   `<style>` block and React `style` attributes are inline. Tightening this
   further requires moving styles out of JSX — a refactor, not a config tweak.
4. **Third-party availability/integrity**: Google Fonts and the public GDG
   events API are external dependencies. Event content is stripped to plain
   text before rendering, which neutralises markup injection from that API.
5. **Dependency hygiene**: run `npm audit` in CI/release checks; keep the
   lockfile committed.

## Reporting

Report suspected vulnerabilities to the chapter organizers via the official
email on the Contact page. Do not open public issues with exploit details
until patched.
