import { useEffect, useState } from 'react';

function installInstructions() {
  const agent = navigator.userAgent.toLowerCase();
  const isAppleMobile = /iphone|ipad|ipod/.test(agent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isAppleMobile) {
    return {
      title: 'Instala AppBird en tu iPhone',
      steps: ['Abre esta página en Safari.', 'Toca Compartir.', 'Elige “Agregar a pantalla de inicio” y confirma con “Agregar”.'],
    };
  }
  if (/android/.test(agent)) {
    return {
      title: 'Instala AppBird en tu Android',
      steps: ['Abre esta página en Chrome.', 'Toca el menú ⋮.', 'Elige “Instalar aplicación” o “Agregar a pantalla principal”.'],
    };
  }
  return {
    title: 'Instala AppBird',
    steps: ['Abre el menú del navegador.', 'Elige “Instalar AppBird” o “Instalar aplicación”.'],
  };
}

export default function PwaInstallButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)');
    const updateInstalled = () => setInstalled(standalone.matches || navigator.standalone === true);
    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };
    standalone.addEventListener?.('change', updateInstalled);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    updateInstalled();
    return () => {
      standalone.removeEventListener?.('change', updateInstalled);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showInstructions) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setShowInstructions(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [showInstructions]);

  async function handleInstall() {
    if (!installPrompt) {
      setShowInstructions(true);
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setInstallPrompt(null);
    if (choice?.outcome === 'accepted') setInstalled(true);
  }

  if (installed) return null;
  const instructions = installInstructions();

  return (
    <>
      <button className="pwa-install-button" type="button" onClick={handleInstall}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 16v3h14v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Instalar app</span>
      </button>
      {showInstructions && (
        <div className="pwa-dialog-backdrop" onClick={() => setShowInstructions(false)}>
          <section
            className="pwa-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="pwa-dialog-close" type="button" aria-label="Cerrar" onClick={() => setShowInstructions(false)}>×</button>
            <span className="pwa-dialog-mark" aria-hidden="true">A</span>
            <p className="eyebrow">AppBird · acceso directo</p>
            <h2 id="pwa-dialog-title">{instructions.title}</h2>
            <ol>{instructions.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <button className="button button-primary pwa-dialog-done" type="button" onClick={() => setShowInstructions(false)}>Entendido</button>
          </section>
        </div>
      )}
    </>
  );
}
