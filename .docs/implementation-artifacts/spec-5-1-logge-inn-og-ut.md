---
title: 'Story 5.1: Logge inn og ut'
type: 'feature'
created: '2026-12-11'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-5-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `/admin/logg-inn` does not exist. `requireAdmin()` redirects there and gets the 404 page, and Andreas has no way to sign in or out without calling the Better Auth API by hand.

**Approach:** Build Story 5.1 in `.docs/planning-artifacts/epics.md` (all its acceptance criteria apply): a plain admin layout, the sign-in page with the form (e-mail, password, «Logg inn»), a «Logg ut» button for a signed-in admin, `src/proxy.ts` that sends a request without a session cookie to the sign-in page, and tests. Sign-in and sign-out are Server Functions in `admin-actions.ts` that work without JavaScript. Show the pages to the user in the browser before committing.

</frozen-after-approval>

## Implementation Notes

- Texts for the form, error and «Logg ut» go in `adminTexts` in `src/server/messages.ts`; the page passes them to the client form.
- Sign-in and sign-out are the Server Functions `signIn` and `signOut` in `src/server/actions/admin-actions.ts`. The check itself is `signInAdmin(auth, …)` in `src/server/auth/sign-in.ts`, which takes `Auth` as an argument so Vitest can run it against in-memory PGlite. A wrong e-mail, a wrong password, a malformed e-mail, an empty or very long (> 200) password and any other failure all give `UNAUTHORIZED`, so there is one message. Only the e-mail is returned for refilling, never the password.
- `src/proxy.ts` checks only that a session cookie exists (`getSessionCookie`, which also knows the `__Secure-` name) and always lets `/admin/logg-inn` through. A forged cookie gets past the proxy and is turned back by `requireAdmin()`; an e2e test covers it.
- `src/app/admin/layout.tsx` reads the session (`getAdmin()`), which makes all admin pages render per request; it shows the logo (not a link) and «Logg ut». It uses a `<div>`, not `<header>`, because `e2e/frame.spec.ts` checks that `/admin` has no header. The drone symbol from the logo is also shown large above «Logg inn» (the user asked for it).
- Sign-up stays off (`disableSignUp: true`, unchanged) and the form has no link anywhere. No public page links to `/admin` (e2e).
- e2e cannot import `messages.ts` (`server-only`), so the texts are written out in `e2e/admin-login.spec.ts`; the form texts there must follow `adminTexts.login`.

## Review Triage Log

Inline review by the same session, 2026-12-11 (no reviewer subagent was started; the user did not ask for one). Three findings, all deferred to `deferred-work.md`:

1. No limit on sign-in attempts, because the Server Function skips Better Auth's rate limit — medium, deferred (one admin, strong password; needs a design choice).
2. A non-admin user would get a cookie before being refused — low, deferred (`requireAdmin()` still rejects it and no such user can exist).
3. Focus is left on the page after the redirect — low, deferred (login and logout work with the keyboard only; found by the e2e test).
