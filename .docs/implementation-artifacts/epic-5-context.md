# Epic 5 Context: Andreas holder oversikt på adminsiden

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

Andreas, the owner, signs in on a page only he knows about, sees every booking and contact message (newest first) with the status of the e-mail to him, opens each one, and resends an e-mail that failed, so no customer is forgotten even when mail delivery breaks. Nobody else can read customer data. Final deadline 15 Dec 23:59.

## Stories

- Story 5.1: Logge inn og ut
- Story 5.2: Se bestillinger og meldinger
- Story 5.3: Sende e-posten på nytt

## Requirements & Constraints

- Only a signed-in user with role `admin` can read stored bookings and messages. Sign-up is off; the admin is made with `npm run create-admin` from environment values.
- The public pages set no cookies and use no browser storage. The only exception is the session cookie of the signed-in admin.
- Wrong e-mail and wrong password give the same message (text from `src/server/messages.ts`); no session is made.
- Rows show time in Europe/Oslo, service or «Melding», name and e-mail status as text («Venter», «Sendes», «Sendt», «Feilet»), never colour alone. «Ikke sendt» marks `pending`, `failed` and `sending` older than 10 minutes, the same rows `npm run unsent` lists.
- No personal data is written to the terminal log. Server errors use `console.error` with a short code and an id.
- Texts: Norwegian bokmål, du-form, short and calm. User wants little text and few buttons. Admin texts live in `src/server/messages.ts`, not in `content.json`.
- Definition of done: all ACs, Vitest (Playwright for user flows), `lint`, `format:check`, `typecheck`, `test`, `build`, `test:e2e` green, committed on branch `epic/5-admin`. One PR for the epic, merged by the user.

## Technical Decisions

- Auth is Better Auth (e-mail and password, admin plugin, Drizzle adapter) configured in `src/server/auth/config.ts` with `disableSignUp: true` and `nextCookies()` last; route file `src/app/api/auth/[...all]/route.ts`.
- `requireAdmin()` is called first in every admin page, admin action and read function in `services/admin.ts`, and before any `try` in a Server Function so a redirect is not caught. `src/proxy.ts` (matcher `/admin/:path*`) only checks that the session cookie exists and is never the only check.
- Layers: pages in `src/app` may import `requireAdmin`, `auth`, the read functions in `services/admin.ts` and `messages.ts`; Client Components import only Server Functions from `src/server`. ESLint enforces this. `services` use no Next.js functions. Files ending `-actions.ts` have `'use server'` and export only callable actions; helpers never do. Files in `src/server` have `import 'server-only'` except `db/schema.ts`, `auth/config.ts` and `-actions.ts`.
- `notifyOwner(kind, id)` in `services/notify.ts` is the only code that changes `emailStatus` (`pending`, `sending`, `sent`, `failed`) and claims a row with a conditional update, so concurrent calls send one e-mail. The customer confirmation is sent only on the first successful send.
- Actions answer with `ActionResult` (`ok`, or `error` of `VALIDATION`, `SPAM`, `SEND_FAILED`, `UNAUTHORIZED`); exceptions never reach the browser.
- Admin pages render per request, carry `noindex`, and have their own simple layout (same tokens, no menu, footer, order button or drone transition). No public page links to `/admin`. Routes are `/admin` and `/admin/logg-inn`.
- Time is stored as `timestamptz` UTC, shown in Europe/Oslo. Tests: Vitest with in-memory PGlite and a fake e-mail sender that can be told to fail; Playwright uses its own data folder, `SPAM_MIN_MS=0`, and a test-only env value (e.g. `EMAIL_FAIL_ONCE=1`) set only in the Playwright config, not in `.env.example`.

## UX & Interaction Patterns

- Login: plain form with visible labels, `autocomplete="username"` and `current-password`, one button «Logg inn», no registration link. The error message receives focus. Must work with keyboard only.
- Admin list: two lists (bookings, messages), each row a `<details>` that opens to show all fields; e-mail and phone are links. Empty states: «Ingen bestillinger ennå.» and «Ingen meldinger ennå.».
- Resend: button «Send e-post på nytt» only on `failed` and `pending` rows; while waiting it reads «Sender …» with `aria-disabled="true"`; result is announced in a status region («E-posten er sendt.» or an error). The order button is not shown under `/admin`.

## Cross-Story Dependencies

- 5.2 builds on the session and `/admin` from 5.1; 5.3 adds a button to the rows from 5.2.
- Builds on Epic 1: the `booking` and `contact_message` tables, `create-admin`, `requireAdmin()`, `notifyOwner`, `npm run unsent`, and the placeholder `src/app/admin/page.tsx`.
