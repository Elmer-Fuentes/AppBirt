let deferredPrompt = null;
let installed = false;
const listeners = new Set();
const standalone = window.matchMedia('(display-mode: standalone)');
const notify = () => listeners.forEach(fn => fn());
export const isInstalled = () => installed || standalone.matches || navigator.standalone === true;
export const getInstallPrompt = () => deferredPrompt;
export function subscribeInstall(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredPrompt = event;
  notify();
});
window.addEventListener('appinstalled', () => {
  installed = true;
  deferredPrompt = null;
  notify();
});
standalone.addEventListener?.('change', notify);
export async function installApp() {
  const prompt = deferredPrompt;
  if (!prompt || isInstalled()) return;
  deferredPrompt = null;
  notify();
  try {
    await prompt.prompt();
    await prompt.userChoice;
  } catch (error) {
    console.error('No fue posible iniciar la instalación.', error);
  }
}
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.error('No fue posible habilitar el modo instalable de AppBird.', error);
    });
  }, { once: true });
}
