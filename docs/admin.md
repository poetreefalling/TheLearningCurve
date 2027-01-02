# Admin: the review desk and the ad manager (thelearningcurve.net/admin)

A password-protected page for reviewing drafts without using GitHub. It lists every open
article pull request (branches starting `article/`), earliest slot first, and for each one:

- every `[JIM: …]` and `[TO VERIFY: …]` item, shown in its paragraph, with a box to type the
  replacement or a button to remove it
- the research-card quotes and the sources, linked, to check word for word
- a link to the branch preview, and a plain editor for the whole article
- **Publish**, which merges the pull request. It stays disabled until no items are left and the
  site check passes. The article then goes live at its slot.

**Preview links are private.** Every branch preview (`*.thelearningcurve-1qx.pages.dev`) sits behind
Cloudflare Access: opening one asks for an email address and sends a one-time code, and only
Jim's own addresses (the "Jim only" policy) are allowed in (a sign-in lasts a week). The live
site and the bare `thelearningcurve-1qx.pages.dev` address stay public. To let someone else review,
add their address to the "Jim only" policy on the "The Learning Curve preview builds" application in
Cloudflare Zero Trust → Access → Applications.

Saving commits to the article's branch ("Edit via review desk: …"), so Claude and GitHub see the
same text. If Claude changed the article after you opened it, the desk refuses to overwrite and
asks you to reload.

## Changes tab

Every other open pull request: site features, docs, plans and settings (anything not on an
`article/` branch), oldest first. Each shows its site check, a link to the preview, the changed
files and the description. **Merge** makes it live; the site rebuilds in about two minutes.

**Edit** opens the change's files. Text files (wording in docs, data files such as
`section-intros.json`, page templates) open in a plain editor; images and deleted files are listed
but left to GitHub. **Save to this change** commits the file to that pull request's own branch
("Edit via changes desk: …"), never to the live site, so the site check and preview run again
before you merge. Data files (`.json`) are checked before saving, so a missing comma can't break
the build. Like the article editor, it refuses to overwrite a file Claude changed after you opened
it (reload and make the change again).

Merge stays disabled until the site check passes, and the server refuses if GitHub reports a
conflict, the PR is a draft, or it changed after you loaded the list (reload to see the latest).
Articles never appear here: they're published from the Articles tab, which checks every flag first.

## Ads tab

The ad manager: book sponsors into the ad slots, pause or remove them, and switch the AdSense
fallback on or off. Changes stay on the page until **Save and publish**, which commits
`src/data/ads.json` (and any new images, into `public/ads/`) to `main` in one commit; the live site
rebuilds in about two minutes. How the slots work, the image sizes and the AdSense setup are in
`docs/ads.md`.

Saving needs the same token as the review desk (Contents: read and write). If `main` has branch
protection that blocks direct commits, the save fails with GitHub's message: allow the token to
push, or ask Claude to open a pull request with the change instead.

## Facts tab

The facts behind /facts/ and /facts.json: who runs the site, how it's funded, how it works. Edit
any label, detail or source, rename a group, reorder or remove facts, or add one. Each fact needs a
source (a page on this site such as `/about/`, or a full https:// address; the source name is
optional) and the date you last checked it: **Today** sets one, and **Mark every fact checked
today** sets them all, once you've read them against their sources. The page's "Last checked" date
is the newest of those dates. Facts not checked for six months are counted at the top.

**Save and publish** commits `src/data/facts.json` to `main` in one commit ("Facts: … (via the
facts editor)"); the live site rebuilds in about two minutes. Like the Ads tab, it refuses to
overwrite if the file changed after you opened it (reload and make the change again), and it needs
the same token.

## Submissions tab

Platforms put forward at /submit. Filter by status, open the vendor's site, email them, add a
private note, and set New, Reviewing, Accepted or Declined. New entries older than 3 days are
flagged as overdue. To decline several at once, tick them (or **Select all**) and choose **Decline
selected**; it asks first, keeps any notes you've typed, and emails no one. **Delete
selected** removes entries for good (spam, tests). It doesn't touch directory profiles. Setup and storage: `docs/submissions.md`.

## Sharing tab (review links)

Send a draft to a contributor or partner. Branch previews are private (only you can open them), so
sharing one opens it to the people you choose, for a set time:

- **Invite by email:** enter their name and email. They open the link, type their email, and
  Cloudflare emails them a one-time code to sign in. The link is the draft's branch preview, so they
  always see the latest version, including your edits after you shared it.
- **Open link:** anyone with the link can view, no sign-in. The link points at the exact version
  you shared (an unguessable address), so later edits don't appear. Easiest for busy partners;
  only send it to people you trust not to forward it.

Choose how long it works (2 days to 30 days). With "Email them the link" ticked, they get an email
from hello@thelearningcurve.net with your message, the link and how to open it (replies come to
you); untick it to copy the link and send it yourself. **Stop sharing** ends a link straight away.
Links that reach their end date are removed the next time you open the Sharing tab or share
something, so open the tab now and then.

How it works: the wildcard Access application "The Learning Curve preview builds" lets only you
into every preview. Each share creates a Cloudflare Access application for that one preview address
("Review link: …"), which Access uses instead of the wildcard. Shares are recorded in the
`review_shares` table of the submissions database.

## One-time setup

1. **GitHub token.** github.com → your photo → Settings → Developer settings → Personal access
   tokens → Fine-grained tokens → Generate new token. Name it "Review desk", choose an
   expiry (a year is fine), Repository access → Only select repositories →
   `poetreefalling/TheLearningCurve`. Under Repository permissions set **Contents: Read and
   write** and **Pull requests: Read and write**. Generate it and copy it.
2. **Cloudflare.** dash.cloudflare.com → Workers & Pages → thelearningcurve → Settings →
   Variables and secrets → Add, for **Production**:
   - `ADMIN_PASSWORD` (type Secret): the password you want for /admin
   - `GITHUB_TOKEN` (type Secret): the token from step 1
   - For review links (Sharing tab): `CF_API_TOKEN` (Secret), `CF_ACCOUNT_ID` (Plaintext),
     `ACCESS_OWNER_EMAILS` (Secret: your addresses, comma-separated; they can always open every
     preview) and optionally `ACCESS_IDP_ID` (Plaintext: the "Email one-time code" login method's
     ID, so reviewers go straight to it). Make the token at dash.cloudflare.com → My Profile → API
     Tokens → Create Token → Custom token: Permissions **Account · Access: Apps and Policies ·
     Edit**, Account resources: your account. The emails use the existing `RESEND_API_KEY`.
3. Redeploy so the new secrets apply: Deployments → the latest production deployment → ⋯ →
   Retry deployment (or simply merge the next article).
4. Visit https://thelearningcurve.net/admin and sign in. You stay signed in for 14 days on
   that browser.

Changing `ADMIN_PASSWORD` signs out every browser. When the token expires the desk shows
"GitHub refused the token": make a new one and replace `GITHUB_TOKEN`.

## Files

- `public/admin/index.html`: the page
- `functions/api/admin/[[path]].ts`: the API (a Cloudflare Pages Function), which holds the
  token and checks the password
