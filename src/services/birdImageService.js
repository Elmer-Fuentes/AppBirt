const imageRequests = new Map();
const claimedImages = new Map();

export function getBirdImage(commonName, scientificName) {
  const cacheKey = `${commonName}|${scientificName}`.toLowerCase();
  if (imageRequests.has(cacheKey)) return imageRequests.get(cacheKey);

  const params = new URLSearchParams({ common: commonName || '', scientific: scientificName || '' });
  const request = fetch(`/api/bird-image?${params}`)
    .then((response) => {
      if (!response.ok) throw new Error('No fue posible buscar la imagen del ave.');
      return response.json();
    })
    .then((data) => {
      const image = data.image || null;
      if (!image) return null;
      const owner = claimedImages.get(image.url);
      if (owner && owner !== cacheKey) return null;
      claimedImages.set(image.url, cacheKey);
      return image;
    })
    .catch(() => null);

  imageRequests.set(cacheKey, request);
  return request;
}
