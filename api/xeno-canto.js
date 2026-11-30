export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.status(405).json({ error: 'Método no permitido.' });
    return;
  }
  const apiKey = process.env.XENO_CANTO_API_KEY;
  if (!apiKey) {
    response.status(400).json({ error: 'No se ha configurado la API key de Xeno-canto.' });
    return;
  }
  try {
    const url = new URL('https://xeno-canto.org/api/3/recordings');
    url.searchParams.set('query', request.query.query || 'cnt:guatemala grp:birds');
    url.searchParams.set('key', apiKey);
    const upstream = await fetch(url, { signal: AbortSignal.timeout(20000) });
    response.status(upstream.status).send(await upstream.text());
  } catch {
    response.status(502).json({ error: 'No fue posible conectar con Xeno-canto.' });
  }
}
