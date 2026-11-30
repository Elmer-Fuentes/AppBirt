if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.error('No fue posible habilitar el modo instalable de AppBird.', error);
    });
  }, { once: true });
}
