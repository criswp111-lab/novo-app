export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (!/^\/api\/v1\/contract\/kline\/[A-Z0-9_]+$/.test(u.pathname))
      return new Response('Não encontrado', { status: 404 });
    const r = await fetch('https://api.mexc.com' + u.pathname + u.search);
    return new Response(r.body, {
      status: r.status,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }
    });
  }
};
