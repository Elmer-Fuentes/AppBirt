import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { Readable } from 'node:stream';

function xenoCantoMiddleware(apiKey) {
  return async (request, response, next) => {
    const requestUrl = new URL(request.url || '/', 'http://localhost');
    if (requestUrl.pathname !== '/api/xeno-canto') return next();

    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (request.method !== 'GET') {
      response.statusCode = 405;
      response.end(JSON.stringify({ error: 'Método no permitido.' }));
      return;
    }
    if (!apiKey || apiKey === 'COLOQUE_SU_API_KEY') {
      response.statusCode = 400;
      response.end(JSON.stringify({ error: 'No se ha configurado la API key de Xeno-canto.' }));
      return;
    }

    try {
      const upstreamUrl = new URL('https://xeno-canto.org/api/3/recordings');
      upstreamUrl.searchParams.set('query', requestUrl.searchParams.get('query') || 'cnt:guatemala');
      upstreamUrl.searchParams.set('key', apiKey);
      const upstreamResponse = await fetch(upstreamUrl, { signal: AbortSignal.timeout(20000) });
      response.statusCode = upstreamResponse.status;
      response.end(await upstreamResponse.text());
    } catch {
      response.statusCode = 502;
      response.end(JSON.stringify({ error: 'No fue posible conectar con Xeno-canto.' }));
    }
  };
}

function xenoCantoAudioMiddleware() {
  return async (request, response, next) => {
    const requestUrl = new URL(request.url || '/', 'http://localhost');
    if (requestUrl.pathname !== '/api/xeno-canto-audio') return next();

    const audioUrlValue = requestUrl.searchParams.get('url');
    let audioUrl;
    try {
      audioUrl = new URL(audioUrlValue);
    } catch {
      response.statusCode = 400;
      response.end('URL de audio no válida.');
      return;
    }
    if (audioUrl.origin !== 'https://xeno-canto.org' || !/^\/\d+\/download$/.test(audioUrl.pathname)) {
      response.statusCode = 400;
      response.end('La URL no corresponde a un audio de Xeno-canto.');
      return;
    }

    try {
      const headers = request.headers.range ? { Range: request.headers.range } : {};
      const upstreamResponse = await fetch(audioUrl, { headers, signal: AbortSignal.timeout(30000) });
      response.statusCode = upstreamResponse.status;
      for (const name of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
        const value = upstreamResponse.headers.get(name);
        if (value) response.setHeader(name, value);
      }
      if (!upstreamResponse.body) {
        response.end();
        return;
      }
      Readable.fromWeb(upstreamResponse.body).pipe(response);
    } catch {
      response.statusCode = 502;
      response.end('No fue posible descargar el audio de Xeno-canto.');
    }
  };
}

function commonsBirdImageMiddleware() {
  const normalize = (value) => value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const plainText = (value = '') => value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

  return async (request, response, next) => {
    const requestUrl = new URL(request.url || '/', 'http://localhost');
    if (requestUrl.pathname !== '/api/bird-image') return next();
    response.setHeader('Content-Type', 'application/json; charset=utf-8');

    const commonName = (requestUrl.searchParams.get('common') || '').slice(0, 100).trim();
    const scientificName = (requestUrl.searchParams.get('scientific') || '').slice(0, 100).trim();
    if (!commonName && !scientificName) {
      response.statusCode = 400;
      response.end(JSON.stringify({ error: 'Indica el nombre del ave para buscar una imagen.' }));
      return;
    }

    try {
      const apiUrl = new URL('https://commons.wikimedia.org/w/api.php');
      for (const [key, value] of Object.entries({
        action: 'query',
        generator: 'search',
        gsrsearch: [commonName, scientificName].filter(Boolean).join(' '),
        gsrnamespace: '6',
        gsrlimit: '10',
        prop: 'imageinfo',
        iiprop: 'url|extmetadata',
        iiurlwidth: '640',
        format: 'json',
      })) apiUrl.searchParams.set(key, value);

      const upstream = await fetch(apiUrl, {
        headers: { 'User-Agent': 'AppBird/1.0 (Universidad Galileo educational project)' },
        signal: AbortSignal.timeout(12000),
      });
      if (!upstream.ok) {
        response.statusCode = 502;
        response.end(JSON.stringify({ error: 'No fue posible buscar imágenes en Wikimedia Commons.' }));
        return;
      }

      const data = await upstream.json();
      const commonKey = normalize(commonName);
      const scientificTokens = normalize(scientificName).split(' ').filter(Boolean);
      const pages = Object.values(data.query?.pages || {});
      const match = pages.find((page) => {
        const rawTitle = page.title?.replace(/^File:\s*/i, '') || '';
        const title = normalize(rawTitle);
        const isPhotoFormat = /\.(jpe?g|png|webp)$/i.test(rawTitle);
        const isLikelyPhoto = !/\b(map|range|distribution|illustration|drawing|specimen|egg)\b/.test(title);
        const speciesMatch = (commonKey && title.includes(commonKey))
          || (scientificTokens.length >= 2 && scientificTokens.every((token) => title.includes(token)));
        return speciesMatch && isPhotoFormat && isLikelyPhoto;
      });
      const info = match?.imageinfo?.[0];
      const thumbnail = info?.thumburl;
      if (!thumbnail || !/^https:\/\/(thumb\.wikimedia\.org|upload\.wikimedia\.org)\//.test(thumbnail)) {
        response.end(JSON.stringify({ image: null }));
        return;
      }

      response.end(JSON.stringify({
        image: {
          url: thumbnail,
          sourceUrl: info.descriptionurl,
          title: plainText(match.title?.replace(/^File:\s*/i, '')),
          author: plainText(info.extmetadata?.Artist?.value || ''),
          license: plainText(info.extmetadata?.LicenseShortName?.value || ''),
        },
      }));
    } catch {
      response.statusCode = 502;
      response.end(JSON.stringify({ error: 'No fue posible conectar con Wikimedia Commons.' }));
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const middleware = xenoCantoMiddleware(env.VITE_XENO_CANTO_API_KEY?.trim());
  const audioMiddleware = xenoCantoAudioMiddleware();
  const imageMiddleware = commonsBirdImageMiddleware();

  return {
    plugins: [
      react(),
      {
        name: 'xeno-canto-local-proxy',
        configureServer(server) {
          server.middlewares.use(middleware);
          server.middlewares.use(audioMiddleware);
          server.middlewares.use(imageMiddleware);
        },
        configurePreviewServer(server) {
          server.middlewares.use(middleware);
          server.middlewares.use(audioMiddleware);
          server.middlewares.use(imageMiddleware);
        },
      },
    ],
  };
});
