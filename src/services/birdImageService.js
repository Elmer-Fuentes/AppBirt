const imageRequests = new Map();

export function getBirdImage(commonName, scientificName) {
  const cacheKey = `${commonName}|${scientificName}`.toLowerCase();
  if (imageRequests.has(cacheKey)) return imageRequests.get(cacheKey);

  const params = new URLSearchParams({ common: commonName || '', scientific: scientificName || '' });
  const request = fetch(`/api/bird-image?${params}`)
    .then((response) => {
      if (!response.ok) throw new Error('No fue posible buscar la imagen del ave.');
      return response.json();
    })
    .then((data) => data.image || null)
    .catch(() => null);

  imageRequests.set(cacheKey, request);
  return request;
}
