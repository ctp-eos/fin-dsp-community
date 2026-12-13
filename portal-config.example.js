/* Community Portal UI — example configuration.
 *
 * Everything deployment-specific lives in this one file. The app code in
 * portal.js never hard-codes an org, a repo, a login, or a group: point
 * this file at another project and the same layer runs there.
 *
 * This file is the FIN-DSP deployment, the first one — Renoise only.
 * Copy it, change the values below, and the layer is yours.
 *
 * To point it at your own project:
 *   1. Register a GitHub OAuth App for your org (device flow — code
 *      login, no server). Copy its Client ID into `clientId` below.
 *      The Client ID is a public identifier, not a secret: it appears
 *      in the login flow by design. There is NO client secret for this
 *      app and none must ever be created or stored.
 *   2. Switch on Discussions in one repo in your org, and create one
 *      category per group (repo Settings → Discussions, or your org's
 *      discussion categories). The category name must match the group's
 *      `category` below.
 *   3. Set `org`, `repo`, `siteName`, and `groups` below.
 *   4. Include this file and portal.js on your page, with the mount
 *      points from example.html.
 */

window.PORTAL_CONFIG = {
  /* Your site's name, as readers see it. Used in the sign-in note only. */
  siteName: "FIN-DSP",

  /* GitHub sign-in (device flow — code login, no server).
   * This Client ID belongs to the FIN-DSP Community OAuth App, registered
   * under the FIN-DSP org. Replace it with your own app's Client ID. */
  clientId: "Ov23liJC5W0GEkGXOZtd",

  /* Where the conversations live. One repo, one group per app: each group
   * is a category inside this repo's conversations. That is the design
   * decision — categories, not one repo per app — so there is one place
   * to look after, one sign-in, and one list of groups.
   *
   * FIN-DSP/.github is the FIN-DSP org's conversation home. A dedicated
   * repo (for example FIN-DSP/fin-dsp-community) would be a cleaner home;
   * switching is a one-line change here (org + repo). */
  org: "FIN-DSP",
  repo: ".github",

  /* Groups. One entry per app space. */
  groups: [
    {
      id: "renoise",
      name: "Renoise",
      tagline: "2002–present · the top tracker in the industry today",
      portal: "/trackers/renoise/",
      /* Category name inside the repo's conversations. The app looks the
       * category up by this name when the page loads. If it does not
       * exist yet, the group shows as "not open yet" — the category is
       * created in the repo's conversation settings, never from this UI. */
      category: "Renoise"
    }
    /* Next group — copy the block above and change id / name / tagline /
       portal / category. Example:
    ,{
      id: "milkytracker",
      name: "MilkyTracker",
      tagline: "The open-source FastTracker II clone — still going",
      portal: "/trackers/milkytracker/",
      category: "MilkyTracker"
    } */
  ]
};
