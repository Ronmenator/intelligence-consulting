# Intelligence Consulting

The replay and Masterclass enrollment share one page at https://intelligence.aitodayconsulting.com/. GitHub Pages serves the root of main. Changes on masterclass are for review. Keep CNAME and .nojekyll in place.

## Working with Codex

1. Clone this repository and check out the masterclass branch. Pull the latest changes before editing.
2. Edit index.html and style.css. Artwork is under replay/. Use Node 22 or later. No dependency installation is required.
3. Run `npm test` and `npm run preview -- "/path/to/webinar.mp4"`. Open http://127.0.0.1:4180/ for local review. Omitting the file uses the hosted video. Checkout and marketing tracking are disabled in local previews.
4. Push changes to the review branch. Check the GitHub Actions result, review on desktop and mobile, and inspect both installment schedules.

## Launch

The MP4 is served from Cloudflare R2 through the existing Sites media endpoint. Do not commit recordings, tokens or payment credentials. A private video will require the owner's release before the public site can play it.

Before merging the release, run `npm run check:video`. This checks anonymous playback at the beginning and end of the video. Only merge when both ranges pass and the page has been approved. Merging to main updates GitHub Pages automatically. Check playback, seeking, package details and Stripe cancellation after release. Revert the merge on main if a rollback is needed.

Both forms POST to the Academy webinar checkout. Keep the tier, option and order fields intact. Academy handles Stripe, receipts and enrollment. Coordinate pricing changes with the Academy owner. The existing register subdomain is deployed separately and should continue to serve older links.

## Current review instructions

- The masterclass branch is the source of truth; the earlier Drive ZIP is superseded.
- Replay and direct Academy enrollment will share intelligence.aitodayconsulting.com.
- Leave register.aitodayconsulting.com and main unchanged.
- Keep the video first, with Professional and Accelerator and both payment options underneath, followed by Meet your Host.
- Local previews block checkout and marketing tracking. Do not place live test orders.
- Do not merge or deploy until explicit release approval and a passing npm run check:video.

## Review handoff

The reviewed changes add program learning outcomes and Meet your Host below enrollment, move the responsibility disclaimer below the footer, show the January 26 start time (2 p.m. CST), and add one introductory-pricing deadline notice above both offers. Direct Academy forms, tier and option values, installment schedules, and order-ID handling are preserved.

Validation: npm test passes. The last npm run check:video returned HTTP 401 because the configured Ronnie-owned media endpoint remains private. Release the recording at the URL in index.html, or update it to the approved public MP4 endpoint, then rerun npm run check:video before merging. The temporary audience change on the separate Yvette-owned Site was restored to custom/private; no Site deployment succeeded.

Publish only after Ronnie approves release. Merge masterclass into main to update intelligence.aitodayconsulting.com. Leave register.aitodayconsulting.com unchanged.
