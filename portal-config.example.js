/* Community Portal UI — example configuration.
 *
 * Everything deployment-specific lives in this one file. The app code in
 * src/ never hard-codes an org, a repo, a login, or a group: point this
 * file at your project and the same layer runs there.
 *
 * FIN-DSP via CTP Energy Software Group. AGPL-3.0 — see LICENSE.
 */

window.COMMUNITY_CONFIG = {
  /* GitHub sign-in: authorization-code flow + PKCE, with the code-to-token
   * exchange done by a small serverless Worker (see
   * worker/auth-exchange.example.js). Browser-only device flow cannot run
   * from a page — GitHub's login endpoints send no CORS headers and 404
   * the preflight (verified Dec 13, 2026), and the token exchange still
   * requires the client secret. So: register a GitHub OAuth App, put its
   * Client ID here (a public identifier, not a secret), and keep the
   * client secret ONLY in the Worker's environment. There is NO client
   * secret in this repo and none must ever be stored here. */
  clientId: "YOUR_OAUTH_CLIENT_ID",

  /* Your Worker endpoint that swaps the sign-in code for a token. */
  authWorker: "https://YOUR-WORKER.example.workers.dev/exchange",

  /* Your GitHub org. Conversations live in Discussions repos under it. */
  org: "YOUR-ORG",

  /* Attached files live OFFSITE, in separate repos — never in the site
   * repo, never in a discussions repo. Each group uploads to its own
   * attachmentsRepo; site-level posts use generalAttachmentsRepo. Posts
   * carry only the link. */
  generalAttachmentsRepo: "your-attachments-general",

  /* Where sign-in lands: the member's own wall. */
  landing: "/wall/",

  /* Optional portal hero artwork base URL. One image per group (and,
   * in the first deployment, per site theme: <group>-<theme>.webp).
   * Groups without artwork set heroArt: "grid" and get a theme-colored
   * pattern grid instead. */
  portalHeroBase: "https://YOUR-SITE.example/images/portal-heroes/",

  /* The wall: personal posts are discussions in their own repo, in the
   * category named here — looked up by exact name at runtime. */
  wall: {
    enabled: true,
    discussionsRepo: "your-discussions-wall",
    category: "Wall"
  },

  /* Groups — one entry per app/community space.
   *
   * One discussions repo PER GROUP: GitHub caps a repo at 25 discussion
   * categories, so one shared repo cannot hold every group's sections.
   * A group is a set of sections; each section is a category inside that
   * group's own discussions repo. Section `name` must match the category
   * name exactly (looked up by name; categories are created in GitHub's
   * web UI — no API creates them). `label` is the short forum name.
   * Group ids are one-word lowercase; the clean site link is
   * /community/<id>/. Where the app has its own public forum, match its
   * board structure; otherwise use a standard set (News / Support /
   * Community / Tracks & Songs / Bug Reports / Feature Requests). */
  groups: [
    {
      id: "app-one",
      name: "App One",
      tagline: "One line about the app",
      portal: "/apps/app-one/",
      attachmentsRepo: "your-attachments-app-one",
      discussionsRepo: "your-discussions-app-one",
      heroArt: "grid",
      sections: [
        { name: "App One — News", label: "News", desc: "News and releases." },
        { name: "App One — Support", label: "Support", desc: "Help and questions." },
        { name: "App One — Community", label: "Community", desc: "General talk." },
        { name: "App One — Bug Reports", label: "Bug Reports", desc: "Report bugs with detail." },
        { name: "App One — Feature Requests", label: "Feature Requests", desc: "Ask for features." }
      ]
    }
    /* Next group — copy the block above, change the values, create its
       discussions + attachments repos and its categories, add its page. */
  ]
};
