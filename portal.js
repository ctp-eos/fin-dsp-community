/* Community Portal UI — portal.js (deprecated).
 *
 * This was the original single-file layer (device-flow sign-in, one
 * shared discussions repo). It is superseded by the modules in src/:
 *
 *   src/auth.js          sign-in (auth-code + PKCE via Worker)
 *   src/community.js     group portals and forums
 *   src/wall.js          member wall and social layer
 *   src/project-view.js  in-wrapper project detail
 *   src/bell.js          notifications bell
 *   src/group-logos.js   square-logo group picker data
 *   src/section-icons.js section concept glyphs
 *
 * Configure via portal-config.example.js; see README.md and
 * example.html. Do not build on this file.
 *
 * FIN-DSP via CTP Energy Software Group. AGPL-3.0 — see LICENSE.
 */
(function () {
  "use strict";
  if (window.console && console.warn) {
    console.warn("portal.js is deprecated — load the modules in src/ instead (see README.md).");
  }
})();
