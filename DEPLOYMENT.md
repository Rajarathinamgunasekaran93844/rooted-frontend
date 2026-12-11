# ROOTED frontend deployment workflow

## Current baseline and branch state

Vercel's current Production deployment is frontend commit `45c32af`
(`Add inline newsletter form validation`) from branch `main`. The testing branch
is separate. Testing changes are developed and deployed independently from
branch `testing`.

Vercel's dashboard confirms `www.soundsrooted.com` is assigned to Production,
`soundsrooted.com` redirects to it, and `rooted-frontend-iota.vercel.app` is
assigned to Preview branch `testing`. The project Production Branch remains
`main` while production is approval-gated. Pushing a validated commit to
`testing` triggers the Preview deployment. The test domain's `/api/health`
proxy reports the test database connected.

## Current environment mapping

| Environment | Git branch | Vercel environment | Domain | Backend |
| --- | --- | --- | --- | --- |
| Testing | `testing` | Preview, branch-scoped | `rooted-frontend-iota.vercel.app` | `rooted-backend-testing` and its dedicated Neon test database |
| Production | `main` (current Vercel setting) | Production | `www.soundsrooted.com` | Existing `rooted-backend` service and production database |

The hosted testing and Production domain assignments were verified in Vercel.
Frontend and backend GitHub `production` branches exist, but the hosted
Production Branch setting remains `main`. Do not change it or deploy a release
until the client approves the exact tested commits and separately authorizes
production execution.

## Frontend API configuration

Browser requests use same-origin `/api/...` routes. On Vercel, the functions read
these server-only variables and proxy to the backend selected for that deployment:

- `ROOTED_BACKEND_URL`
- `ROOTED_API_PROXY_TOKEN`

Set both variables in the Vercel **Preview** environment scoped to branch
`testing`, using the testing service URL and a token shared only with that
testing backend. Keep the existing production values in the **Production**
environment and use the matching production backend token there. Do not set
either variable with a `VITE_` prefix. The testing backend should be a separate
Render service connected to branch `testing` and a dedicated, non-production
Neon database.

`vercel.json` no longer sends health/catalog requests directly to the production
Render URL. `/api/health` and `/api/catalog/*` now use Vercel functions and the
environment-specific backend proxy. This fails closed (503) when that deployment
does not have its own backend URL and proxy token configured, rather than falling
back to production.

For local frontend work, Vite proxies `/api` to `http://localhost:8080`; no
frontend API URL is needed. Backend local secrets belong in the ignored backend
`.env.testing` file and must use test-only credentials. See the backend README
for the environment-specific values.

## Verified Vercel settings and remaining work

1. Confirm the project is connected to
   `Rajarathinamgunasekaran93844/rooted-frontend`, with Root Directory set to
   the repository root (`.`), build command `npm run build`, and output
   directory `dist`.
2. Verified domain assignment: `rooted-frontend-iota.vercel.app` targets Preview
   branch `testing`; `www.soundsrooted.com` remains on Production, and the apex
   `soundsrooted.com` redirects to `www`.
3. Vercel Preview branch `testing` has `ROOTED_BACKEND_URL` set to
   `https://rooted-backend-testing.onrender.com` and a separate secret
   `ROOTED_API_PROXY_TOKEN`. Its Ready deployment uses these variables.
4. The Production Branch setting remains `main`, and its backend variables and
   credentials were not changed. Do not move it to `production` or deploy
   production while client approval and release authorization are pending.
5. Push reviewed frontend changes to `origin/testing` to update the Preview
   deployment; verify the resulting deployment and test API health before client
   review.
6. Confirm that the `production` branch rule requires a reviewed pull request and
   successful build checks; this dashboard setting has not been verified.

Vercel supports assigning a domain to a specific Preview Git branch. The domain
assignment above was verified in the project dashboard.

## CI, release, and rollback

- GitHub Actions runs API proxy tests, lint, and production build checks on pushes to `testing` and
  `production`, and on pull requests targeting `production`.
- Keep `testing` and `production` as separate branches. Do not use `main` for new
  work. The local `main` branch is retained as the original baseline.
- Review both frontend and backend changes for one release. Record the client-
  approved testing commit in each PR. Require approval before merging either PR
  into `production`.
- Before a release, back up the production Neon database using Neon restore
  points/branching and confirm that Razorpay production credentials are scoped
  only to the production backend. Do not run integration tests against production.
- If a frontend deployment fails, use Vercel's Rollback action to restore the
  previous successful production deployment, then revert the merge commit on
  `production` after identifying the cause. For backend incidents, use Render's
  previous successful deploy rollback and restore the database from the latest
  verified production restore point if a schema/data change requires it.

### Client approval and release record

The exact message `CLIENT APPROVED – PROCEED TO PRODUCTION` starts production
release preparation. It does not permit an immediate merge or deployment. First
verify the approved frontend and backend testing commit IDs, re-run the required
checks, review database compatibility, and prepare a rollback plan. Present the
release summary and wait for separate explicit authorization before executing
any production merge or deployment. Messages such as “looks good”, “done”, or
“continue” are not production authorization.

Record each release with these fields:

- Date and repository
- Branch and commit ID
- Modified files, features, and bug fixes
- Local build and test results
- Testing deployment status and URL
- Client approval status
- Production authorization and deployment status
- Remaining issues and rollback reference

## Commands

From `rooted-frontend`:

```powershell
git switch testing
npm ci
npm run lint
npm run build
git add <reviewed-files>
git commit -m "Describe the tested change"
git push origin testing
```

Create a pull request from `testing` to `production` only after client acceptance.
Merge and deploy production only after the review and required checks pass.
