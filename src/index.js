// Cloudflare Worker: website statis Ethereal SMP.
// Semua routing SPA ditangani oleh assets binding (not_found_handling: single-page-application).
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
