export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Read-only health endpoint: confirms the Worker can retrieve index.html
    // from the static-assets binding. It does not call Supabase or any AI.
    if (url.pathname === "/_bds-health") {
      try {
        const indexResponse = await env.ASSETS.fetch(
          new URL("/index.html", request.url)
        );
        const healthy = indexResponse.ok;
        return Response.json(
          {
            ok: healthy,
            service: "BDS Office",
            worker: "running",
            assetsBinding: true,
            indexStatus: indexResponse.status,
            indexContentType: indexResponse.headers.get("content-type")
          },
          {
            status: healthy ? 200 : 503,
            headers: {
              "Cache-Control": "no-store",
              "X-Content-Type-Options": "nosniff"
            }
          }
        );
      } catch (error) {
        return Response.json(
          {
            ok: false,
            service: "BDS Office",
            worker: "running",
            assetsBinding: false,
            error: "Static asset check failed"
          },
          {
            status: 503,
            headers: {
              "Cache-Control": "no-store",
              "X-Content-Type-Options": "nosniff"
            }
          }
        );
      }
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { "Allow": "GET, HEAD", "Cache-Control": "no-store" }
      });
    }

    // Resolve the site root directly to index.html, then serve the file
    // from this deployment's static assets.
    if (url.pathname === "/" || url.pathname === "") {
      url.pathname = "/index.html";
    }

    try {
      return await env.ASSETS.fetch(new Request(url.toString(), request));
    } catch (error) {
      return new Response("BDS Office asset service unavailable", {
        status: 503,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }
  }
};
