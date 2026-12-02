export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') return new Response('ok');
    const body = await request.text();
    ctx.waitUntil(fetch(env.APPS_URL, {
      method: 'POST',
      body: body,
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow'
    }));
    return new Response('ok');
  }
};