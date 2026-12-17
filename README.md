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
