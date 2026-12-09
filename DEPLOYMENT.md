# ROOTED frontend deployment workflow

## Current baseline and branch state

The latest public Vercel production deployment recorded by GitHub is frontend commit
`45c32af` (`Add inline newsletter form validation`, Dec 7, 2026). The local
`production` branch is pinned to that commit. A `testing` branch has been created
from the same baseline. The existing uncommitted Navbar and Archives edits were
preserved in the testing worktree and are not included in a commit by this setup.

The Vercel dashboard requires account sign-in, so its current Production Branch,
domain assignments, and environment-variable scopes have not been changed or
independently read. The verified public deployment for `45c32af` is labeled
Production by Vercel's GitHub deployment status. Keep the currently live domain
mapping in place until Vercel's project settings are reviewed.

## Target environment mapping

| Environment | Git branch | Vercel environment | Domain | Backend |
| --- | --- | --- | --- | --- |
| Testing | `testing` | Preview, branch-scoped | `rooted-frontend-iota.vercel.app` | Dedicated testing Render service and Neon test database |
| Production | `production` | Production | `www.soundsrooted.com` | Existing production Render service and production database |

The `production` branch is currently a local baseline only. The backend's live
Render commit and Vercel account settings must be verified before changing any
production branch or deployment setting. Do not merge `testing` into
`production` until the client has explicitly approved the exact tested commit.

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
`.env` file. See the backend README for the environment-specific values.

## Vercel settings to apply after sign-in

1. Confirm the project is connected to
   `Rajarathinamgunasekaran93844/rooted-frontend`, with Root Directory set to
   the repository root (`.`), build command `npm run build`, and output
   directory `dist`.
2. Confirm the current Production Branch and existing domain assignments. Preserve
   `www.soundsrooted.com` on the existing production deployment while settings
   are reviewed.
3. Set Production Branch to `production` only after the production baseline is
   confirmed in Vercel and Render. Keep production deployments gated on reviewed
   merges to that branch.
4. Assign `rooted-frontend-iota.vercel.app` to Preview branch `testing` in
   Settings → Domains. Leave `www.soundsrooted.com` on Production. Do not change
   DNS records.
5. Add the Preview branch-scoped `ROOTED_BACKEND_URL` and
   `ROOTED_API_PROXY_TOKEN` for `testing`; verify the Production-scoped values
   point only to the existing production service. Never copy production database
   credentials or production Razorpay secrets into Preview.
6. Configure the `production` branch rule to require a reviewed pull request and
   successful frontend build checks. Disable automatic merging/deployment of
   testing changes into production.

Vercel supports assigning a domain to a specific Preview Git branch. The exact
account configuration still requires review in the project dashboard.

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
