# Community Portal UI

A friendly front end over GitHub — forums, member walls, profiles and
project pages for people who have never used GitHub and never need to
learn its UI. GitHub is the back end (sign-in, discussions, storage,
activity); this layer is the face. Members pick a group, read, post and
reply in plain language. GitHub's words (repo, category, discussion, PR)
never appear in anything they read. The one GitHub touchpoint is the
"Sign in with GitHub" button.

FIN-DSP via CTP Energy Software Group.

This is generic portal code. It carries no site navigation, no headers,
and no deployment identifiers: everything specific to a deployment —
org, repos, groups, sign-in app, artwork — lives in one config file.
Point the config at your project and the same layer runs there.

## Architecture

Static site + GitHub API + one tiny serverless function. No database of
our own, no backend to run.

- **Sign-in: GitHub authorization-code flow + PKCE**, with the
  code-to-token exchange done by a small serverless Worker
  (`worker/auth-exchange.example.js`). Browser-only flows cannot work:
  GitHub's login endpoints send no CORS headers and 404 the preflight,
  and the exchange requires the client secret — which lives only in the
  Worker's environment, never in this repo or the browser. The token
  lives in `sessionStorage` (with a local-storage fallback envelope);
  closing the tab signs out.
- **Groups are portals.** Each group (an app, a topic, a community) gets
  its own page — hero, section list, latest activity — with its forum as
  the centrepiece. Sections match the app's own public forum structure
  where one exists; otherwise a standard set (News / Support /
  Community / Tracks & Songs / Bug Reports / Feature Requests).
- **One discussions repo per group.** GitHub caps a repo at 25
  discussion categories, so one shared repo cannot hold every group's
  sections. Each section is a category inside that group's own
  discussions repo, looked up by exact name. Categories are created in
  GitHub's web UI — no API creates them.
- **Forums public-readable, member layer gated.** Portals read signed
  out (public REST); posting needs sign-in. Walls, profiles and people
  lists sit behind sign-in. Honest limit: a static page cannot truly
  lock content — the gate lives in the page, and the underlying GitHub
  repos remain as public as you made them.
- **The wall is a social layer**: post to your own wall, a following
  feed (wall posts, group conversations, releases, activity), likes
  (GitHub reactions), inline comments, share, @mentions with
  autocomplete, track/image post cards, follow/unfollow everywhere,
  people lists, and a nodal "degrees" view of following/followers.
  Personal posts are discussions in a dedicated wall repo.
- **Attachments live offsite.** Uploads go to separate attachments repos
  (one per group, plus one general) — never the site repo, never a
  discussions repo. Posts carry only the link.
- **Project pages in the wrapper.** A project's detail — README
  (sanitised), commits, releases with downloadable assets, contributors,
  fork and follow actions — renders inside your site instead of kicking
  the reader to github.com.
- **Notifications bell** from GitHub notifications, in plain language.
- **Config-driven throughout.** Group picker (square logo, then name),
  section icons, hero artwork per group (or a theme-coloured pattern
  grid), all from config.

## Files

| File | What it is |
| --- | --- |
| `src/auth.js` | Sign-in (auth-code + PKCE via Worker), session, header states. |
| `src/community.js` | Group portals and forums: sections, conversations, composer, attachments. |
| `src/wall.js` | Member wall and social layer: feed, likes, comments, share, mentions, people, degrees. |
| `src/project-view.js` | In-wrapper project detail: README, commits, releases/downloads, fork/follow. |
| `src/bell.js` | Notifications bell. |
| `src/group-logos.js` | Square-logo group picker data. |
| `src/section-icons.js` | One square glyph per section concept. |
| `portal-config.example.js` | Example configuration. Copy it, change the values. |
| `worker/auth-exchange.example.js` | Token-exchange Worker pattern; secret from environment only. |
| `example.html` | Minimal page with the mount points. |
| `portal.js` | Deprecated: the original single-file layer. Use `src/`. |
| `LICENSE` | AGPL-3.0. |

## Setup — point it at your project

1. **Register a GitHub OAuth App** in your org. Callback = your
   community page URL. Put the Client ID (a public identifier) in the
   config; keep the client secret only in the Worker's environment.
2. **Deploy the Worker** from `worker/auth-exchange.example.js` with
   `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_ORIGIN` set,
   and put its URL in the config as `authWorker`.
3. **Create the repos** under your org, Discussions switched on: one
   discussions repo per group, one wall repo, one attachments repo per
   group plus one general.
4. **Create the categories** in each discussions repo (web UI), names
   matching the config's section names exactly.
5. **Set the config**: `clientId`, `authWorker`, `org`, `groups`, `wall`.
   Add a group by appending one entry — no code changes.
6. **Mount it**: the mount points from `example.html`, config first, then
   the `src/` modules. Style the classes with your site's theme — the
   layer ships unstyled on purpose.

## License

AGPL-3.0 — see `LICENSE`.

## Credits

FIN-DSP via CTP Energy Software Group.
