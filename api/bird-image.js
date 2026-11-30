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

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.status(405).json({ error: 'Método no permitido.' });
    return;
  }
  const commonName = String(request.query.common || '').slice(0, 100).trim();
  const scientificName = String(request.query.scientific || '').slice(0, 100).trim();
  if (!commonName && !scientificName) {
    response.status(400).json({ error: 'Indica el nombre del ave para buscar una imagen.' });
    return;
  }
  try {
    const apiUrl = new URL('https://commons.wikimedia.org/w/api.php');
    for (const [key, value] of Object.entries({
      action: 'query', generator: 'search',
      gsrsearch: [commonName, scientificName].filter(Boolean).join(' '),
      gsrnamespace: '6', gsrlimit: '10', prop: 'imageinfo',
      iiprop: 'url|extmetadata', iiurlwidth: '640', format: 'json',
    })) apiUrl.searchParams.set(key, value);
    const upstream = await fetch(apiUrl, {
      headers: { 'User-Agent': 'AppBird/1.0 (Universidad Galileo educational project)' },
      signal: AbortSignal.timeout(12000),
    });
    if (!upstream.ok) {
      response.status(502).json({ error: 'No fue posible buscar imágenes en Wikimedia Commons.' });
      return;
    }
    const data = await upstream.json();
    const commonKey = normalize(commonName);
    const scientificTokens = normalize(scientificName).split(' ').filter(Boolean);
    const match = Object.values(data.query?.pages || {}).find((page) => {
      const rawTitle = page.title?.replace(/^File:\s*/i, '') || '';
      const title = normalize(rawTitle);
      const photoFormat = /\.(jpe?g|png|webp)$/i.test(rawTitle);
      const likelyPhoto = !/\b(map|range|distribution|illustration|drawing|specimen|egg)\b/.test(title);
      const speciesMatch = (commonKey && title.includes(commonKey))
        || (scientificTokens.length >= 2 && scientificTokens.every((token) => title.includes(token)));
      return speciesMatch && photoFormat && likelyPhoto;
    });
    const info = match?.imageinfo?.[0];
    const thumbnail = info?.thumburl;
    if (!thumbnail || !/^https:\/\/(thumb\.wikimedia\.org|upload\.wikimedia\.org)\//.test(thumbnail)) {
      response.status(200).json({ image: null });
      return;
    }
    response.status(200).json({ image: {
      url: thumbnail, sourceUrl: info.descriptionurl,
      title: plainText(match.title?.replace(/^File:\s*/i, '')),
      author: plainText(info.extmetadata?.Artist?.value || ''),
      license: plainText(info.extmetadata?.LicenseShortName?.value || ''),
    } });
  } catch {
    response.status(502).json({ error: 'No fue posible conectar con Wikimedia Commons.' });
  }
}
