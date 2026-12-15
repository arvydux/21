// www.prusakovuuzeiga.lt -> prusakovuuzeiga.lt, and byte ranges for MP4
// (static assets do not answer Range requests, which iOS Safari needs to play video).

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    if (!url.pathname.endsWith('.mp4')) {
      return env.ASSETS.fetch(request);
    }

    const range = request.headers.get('Range');
    const asset = await env.ASSETS.fetch(request.url, { headers: { 'Accept-Encoding': 'identity' } });
    const match = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());

    if (!match || asset.status !== 200) {
      const response = new Response(asset.body, asset);
      response.headers.set('Accept-Ranges', 'bytes');
      return response;
    }

    const body = await asset.arrayBuffer();
    const size = body.byteLength;
    let start = match[1] === '' ? size - Number(match[2]) : Number(match[1]);
    const end = match[1] === '' || match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
    start = Math.max(0, start);

    if (start > end || start >= size) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }

    const headers = new Headers(asset.headers);
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));

    return new Response(body.slice(start, end + 1), { status: 206, headers });
  },
};
