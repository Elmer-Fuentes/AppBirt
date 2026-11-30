import { useState } from 'react';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Birds from './pages/Birds.jsx';
import { getBirdsFromGuatemala } from './services/birdsService.js';
import PwaInstallButton from './components/PwaInstallButton.jsx';

export default function App() {
  const [view, setView] = useState('home');
  const [status, setStatus] = useState('idle');
  const [recordings, setRecordings] = useState([]);
  const [error, setError] = useState('');
  const [visibleCount, setVisibleCount] = useState(10);

  async function loadBirds() {
    setView('birds');
    setStatus('loading');
    setError('');
    setVisibleCount(10);
    try {
      const results = await getBirdsFromGuatemala();
      setRecordings(results);
      setStatus(results.length ? 'success' : 'empty');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Ocurrió un error inesperado.');
      setStatus('error');
    }
  }

  function goHome() { setView('home'); }

  return (
    <div className="app-shell">
      <Header onHome={goHome} isHome={view === 'home'} />
      {view === 'home' ? <Home onLoad={loadBirds} /> : <Birds status={status} error={error} recordings={recordings} visibleCount={visibleCount} onRetry={loadBirds} onShowMore={() => setVisibleCount((count) => count + 10)} />}
      <footer className="site-footer"><span>AppBird</span><span>Registros sonoros · Xeno-canto</span></footer>
      <PwaInstallButton />
    </div>
  );
}
