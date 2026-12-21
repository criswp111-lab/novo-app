export default {
  async fetch() {
    return new Response(
      "Este protótipo está em modo educacional e não disponibiliza conexão com corretoras.",
      { status: 410, headers: { "content-type": "text/plain; charset=utf-8" } }
    );
  }
};
