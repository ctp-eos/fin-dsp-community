# Community Portal UI

A friendly front end over GitHub Discussions — so people can take part like
on any forum or social network, without ever having to learn GitHub's UI.

A FIN-DSP original, built by the CTP Energy Software Group.

## The idea

GitHub already runs the whole back end — sign-in, database, discussions,
storage, all of it. This project builds only the face on top of it. The
people using it are community members, not GitHub users: they pick a group,
read what's happening, and post replies in plain language. GitHub's words
(repo, category, discussion, PR) never appear in anything they read. The
one GitHub touchpoint is the "Sign in with GitHub" button.

No server. No database of our own. No backend to run. The page talks
straight to GitHub from the browser.

## How it works

- **Sign-in: GitHub device flow (code login).** The page shows a short
  code; the person types it at github.com/device. No password is ever
  typed here, and there is no client secret anywhere — device flow does
  not use one, and none must ever be created for the login app. The
  sign-in token lives in `sessionStorage` only. Closing the tab forgets it.
- **Conversations: GitHub Discussions, via the GraphQL API.** Listing,
  reading, replying, and starting a conversation all run against one repo's
  Discussions, with the signed-in person's token.
- **One repo, one group per community.** Each group (an app, a topic, a
  project) is a *category* inside that repo's Discussions — not one repo
  per group. One place to look after, one sign-in, one list of groups.
- **Config-driven.** Everything deployment-specific lives in one file
  (`portal-config.example.js`): the login app, the org and repo, the
  groups. Point it at another project and the same layer runs there.
- **Plain language throughout.** Group, conversation, reply — never repo,
  category, discussion, or PR.

One honest limit, built into GitHub's API: reading needs a sign-in, even
for public conversations. Signed-out visitors see the groups and a sign-in
prompt, not the conversations themselves.

## Files

| File | What it is |
| --- | --- |
| `portal.js` | The whole layer: sign-in, groups, lists, threads, replies. Include it after the config. |
| `portal-config.example.js` | The FIN-DSP deployment — the first one. Copy it and change the values to point the layer at your project. |
| `example.html` | A minimal page with the mount points. Copy it and theme it with your site. |
| `LICENSE` | The license for this code. |

## Setup — point it at your project

1. **Register a GitHub OAuth App** in your org (Settings → Developer
   settings → OAuth Apps). Device flow needs no callback handling and no
   secret. Copy its Client ID into `clientId`.
2. **Switch on Discussions** in one repo in your org, and **create one
   category per group** (repo Settings → Discussions, or your org's
   discussion categories). The category name must match the group's
   `category` in the config. If a category does not exist yet, that group
   shows as "not open yet" instead of erroring.
3. **Set the config**: `siteName`, `org`, `repo`, and `groups` in
   `portal-config.example.js`. Add a group by appending one entry — no
   code changes.
4. **Mount it on a page**: the three mount points from `example.html`
   (`#communityApp`, `#commAuth`, `#commNotice`), then the two script
   tags. Style the `comm-*` classes with your site's theme — the layer
   ships unstyled on purpose.

## The FIN-DSP deployment

FIN-DSP's tracker portals were the first use: one discussion group per
tracker app. Renoise opened first; MilkyTracker and the rest follow the
same pattern — one config entry each. The live deployment runs on
[FIN-DSP](https://fin-dsp.github.io/community/).

The same layer can serve any project the same way — VJ software, other
communities, anything with a GitHub org behind it.

## License

See `LICENSE`.

## Credits

A FIN-DSP original, built by the CTP Energy Software Group.
