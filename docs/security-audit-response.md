# Security & Performance Audit Response — tanzaniareach.com

**Date:** 2026-12-10 · **Branch:** `arena/cd8673e3-tanzania-connect` · **Scope:** Lighthouse
Best Practices 73/100 audit findings (security headers, broken analytics, discoverability,
third-party cookies).

---

## 1. Security headers — ✅ Hardened & enforced at both layers

The audit found CSP, HSTS and `X-Content-Type-Options` missing on live responses. The
headers already lived in `next.config.ts`; this change hardens them and adds a
platform-edge copy so they are served regardless of framework routing:

| Header | Value | Where |
| --- | --- | --- |
| `Content-Security-Policy` | see below | `next.config.ts` **and** `vercel.json` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | both |
| `X-Content-Type-Options` | `nosniff` | both |
| `X-Frame-Options` | `DENY` | both |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | both |

CSP hardening applied (adapted to the app's real integrations — Firebase, Cloudinary,
Google sign-in, Spline, Google Fonts — rather than the audit's literal snippet):

- **Added `object-src 'none'`** (per the audit's suggested CSP).
- **Added `frame-ancestors 'none'`** (CSP2 equivalent, doubling `X-Frame-Options: DENY`).
- **Removed all `*.posthog.com` sources** (analytics removed, see §2).
- **Removed unused `googletagmanager.com` / `google-analytics.com` script sources** —
  nothing in the codebase loads them; unused script allowances are pure attack surface.
- Kept `'unsafe-inline'`/`'unsafe-eval'` in `script-src` — Next.js hydration requires
  inline scripts; a nonce-based CSP is a possible future upgrade.

## 2. Broken PostHog integration (401/404 console errors) — ✅ Removed

The PostHog client was initialised with a placeholder key
(`phc_tanzania_reach_telemetry_pub`), producing **401** on every capture request and
**404** on the config endpoint — exactly what the audit recorded.

- Deleted `src/components/analytics/posthog-provider.tsx` and its use in `src/app/layout.tsx`.
- Removed the `posthog-js` dependency (`package.json`, `package-lock.json`, `pnpm-lock.yaml`).
- Removed the stale `NEXT_PUBLIC_POSTHOG_KEY` / `NEXT_PUBLIC_POSTHOG_HOST` variables from
  the Vercel project.
- Replaced telemetry with **Vercel Web Analytics** (`@vercel/analytics`, already a
  dependency and already enabled on the Vercel project but never mounted). It is
  first-party, cookieless and loads from `/_vercel/insights/script.js` (allowed by
  `script-src 'self'` — no CSP change needed).

## 3. Global search — ✅ `<input type="search">` in the navigation bar

The audit noted the Official Directory (the primary data hub) was only reachable through
several click-depths and that no search input existed.

- **`src/components/global-search.tsx`** — a visible `<input type="search">` in the
  navbar on every viewport (compact on phones) and at the top of the mobile drawer.
  - Instant results grouped into **Emergency numbers**, **Directory** and
    **Guides & pages**.
  - Urgent queries ("emergency", "112", "police"…) pin the verified emergency lines
    (112 / 115 / 114) with tap-to-call links.
  - Enter jumps to `/directory?q=…`; arrow keys + Enter select a highlighted result.
- **`src/lib/directory-data.ts`** — the directory dataset extracted to a shared module
  (single source of truth for the page and the search).
- **`src/lib/search-index.ts`** — static page/keyword index for sector guides.
- **`src/components/directory-explorer.tsx`** — `/directory` now supports `?q=`
  filtering (fed by the nav search) with a zero-state that links to `/guides?q=…`.

## 4. Third-party cookies from `apis.google.com` — ⚠️ Documented follow-up

The 29 third-party cookies come from **Google Identity Services**, loaded by the Firebase
`signInWithPopup` Google login (`/login` and the admin portal). This cannot be removed
without removing Google sign-in. Two mitigations are available for a future change:

1. Switch Google login to `signInWithRedirect` + `getRedirectResult` (top-level
   navigation avoids the third-party iframe context; recommended by Google for the
   third-party-cookieless web).
2. Longer term, migrate to the Firebase/GSI **FedCM**-based credential flow.

The `Permissions-Policy: browsing-topics=()` header already blocks Google Topics tracking.

## Notes / residual observations (not part of this change)

- `public/firebase-messaging-sw.js` uses `importScripts('https://www.gstatic.com/…')`
  which the CSP `script-src` does not allow — push notifications (FCM) would fail to
  register under CSP. If FCM is used, add `https://www.gstatic.com` to `script-src`
  (both config copies) or self-host the compat SDKs.
- The CSP copies in `next.config.ts` and `vercel.json` must be kept in sync when origins
  change (comment in `next.config.ts` marks the pair).
