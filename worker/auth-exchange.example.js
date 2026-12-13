/* Community Portal UI — sign-in token exchange Worker (example).
 *
 * Why this exists: GitHub's OAuth token endpoint sends no CORS headers,
 * so a browser page cannot exchange the authorization code itself, and
 * the exchange requires the client secret, which must never ship in
 * page code. This tiny Worker is the whole "backend": it receives
 * { code, code_verifier, redirect_uri } from the page, swaps them at
 * GitHub with the secret from its environment, and returns the token.
 *
 * Deploy (Cloudflare Workers shown; any serverless function works):
 *   1. Register a GitHub OAuth App; callback = your community page URL.
 *   2. Set Worker env: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET (secret),
 *      ALLOWED_ORIGIN = your site origin, e.g. https://your-site.example
 *   3. Put the Worker URL in portal-config as authWorker.
 * The secret lives in the Worker environment only — never in a repo.
 *
 * FIN-DSP via CTP Energy Software Group. AGPL-3.0 — see ../LICENSE.
 */
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return new Response("method", { status: 405, headers: cors });
    let body;
    try { body = await request.json(); } catch { return json({ error: "bad_json" }, 400, cors); }
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code: body.code,
        code_verifier: body.code_verifier,
        redirect_uri: body.redirect_uri
      })
    });
    const data = await res.json();
    if (!data.access_token) return json({ error: data.error || "exchange_failed" }, 400, cors);
    return json({ access_token: data.access_token, scope: data.scope }, 200, cors);
  }
};
function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status, headers: { ...cors, "Content-Type": "application/json" }
  });
}
