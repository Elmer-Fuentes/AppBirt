import { Readable } from 'node:stream';

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.status(405).send('Método no permitido.');
    return;
  }
  let audioUrl;
  try {
    audioUrl = new URL(request.query.url);
  } catch {
    response.status(400).send('URL de audio no válida.');
    return;
  }
  if (audioUrl.origin !== 'https://xeno-canto.org' || !/^\/\d+\/download$/.test(audioUrl.pathname)) {
    response.status(400).send('La URL no corresponde a un audio de Xeno-canto.');
    return;
  }
  try {
    const headers = request.headers.range ? { Range: request.headers.range } : {};
    const upstream = await fetch(audioUrl, { headers, signal: AbortSignal.timeout(30000) });
    response.status(upstream.status);
    for (const name of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
      const value = upstream.headers.get(name);
      if (value) response.setHeader(name, value);
    }
    if (upstream.body) Readable.fromWeb(upstream.body).pipe(response);
    else response.end();
  } catch {
    response.status(502).send('No fue posible descargar el audio de Xeno-canto.');
  }
}
