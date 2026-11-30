import { useEffect, useState } from 'react';
import { getBirdImage } from '../services/birdImageService.js';

function valueOrFallback(value, fallback = 'No disponible') {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export default function BirdCard({ recording }) {
  const [birdImage, setBirdImage] = useState(null);
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const commonName = [recording.gen, recording.sp].filter(Boolean).join(' ');
  const displayName = valueOrFallback(recording.en, commonName || 'Ave sin nombre');
  const scientificName = valueOrFallback(commonName, 'Nombre científico no disponible');

  useEffect(() => {
    let active = true;
    setBirdImage(null);
    setImageUnavailable(false);
    getBirdImage(displayName, scientificName).then((image) => {
      if (!active) return;
      if (image) setBirdImage(image);
      else setImageUnavailable(true);
    });
    return () => { active = false; };
  }, [displayName, scientificName]);

  let audioUrl = '';
  try {
    const providedAudioUrl = new URL(recording.file);
    if (providedAudioUrl.origin === 'https://xeno-canto.org' && /^\/\d+\/download$/.test(providedAudioUrl.pathname)) {
      audioUrl = `/api/xeno-canto-audio?url=${encodeURIComponent(providedAudioUrl.href)}`;
    }
  } catch {
    audioUrl = '';
  }
  const id = recording.id ? `XC${recording.id}` : '';

  return (
    <article className="bird-card">
      {birdImage && !imageUnavailable && <figure className="bird-photo">
        <img src={birdImage.url} alt={`Fotografía de ${displayName}`} loading="lazy" onError={() => setImageUnavailable(true)} />
        <figcaption>
          Foto: {birdImage.author || 'autor no indicado'}{birdImage.license ? ` · ${birdImage.license}` : ''}
          {birdImage.sourceUrl && <> · <a href={birdImage.sourceUrl} target="_blank" rel="noreferrer">Wikimedia Commons</a></>}
        </figcaption>
      </figure>}
      {imageUnavailable && <p className="bird-photo-missing">Imagen de la especie no disponible</p>}
      <div className="bird-card-top">
        <div>
          <p className="eyebrow">{valueOrFallback(recording.family, 'Familia no disponible')}</p>
          <h2>{displayName}</h2>
          <p className="scientific">{scientificName}</p>
        </div>
        {id && <span className="recording-id">{id}</span>}
      </div>
      <dl className="bird-details">
        <div><dt>Ubicación</dt><dd>{valueOrFallback(recording.loc)}</dd></div>
        <div><dt>País</dt><dd>{valueOrFallback(recording.cnt, 'Guatemala')}</dd></div>
        <div><dt>Grabación</dt><dd>{valueOrFallback(recording.rec)}</dd></div>
        <div><dt>Fecha · tipo</dt><dd>{[recording.date, recording.type].filter(Boolean).join(' · ') || 'No disponible'}</dd></div>
      </dl>
      <div className="audio-row">
        {audioUrl ? <audio controls preload="none" src={audioUrl} aria-label={`Audio de ${displayName}`} /> : <p className="audio-missing">Audio no disponible</p>}
      </div>
    </article>
  );
}
