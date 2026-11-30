import { useEffect, useState } from 'react';
import { getInstallPrompt, installApp, isInstalled, subscribeInstall } from '../pwa.js';

export default function PwaInstallButton() {
  const [available, setAvailable] = useState(() => Boolean(getInstallPrompt()) && !isInstalled());
  useEffect(() => {
    const update = () => setAvailable(Boolean(getInstallPrompt()) && !isInstalled());
    const unsubscribe = subscribeInstall(update);
    update();
    return unsubscribe;
  }, []);
  if (!available) return null;
  return (
    <button className="pwa-install-button" type="button" onClick={installApp}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 16v3h14v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Instalar app</span>
    </button>
  );
}
