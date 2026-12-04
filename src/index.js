export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/status") {
      return Response.json({ ok: true, message: "PAPELIA AI está funcionando" });
    }

    return new Response("PAPELIA AI activa");
  }
};