import BirdCard from '../components/BirdCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';

export default function Birds({ status, error, recordings, visibleCount, onRetry, onShowMore }) {
  return (
    <main className="birds-view">
      <section className="list-heading"><p className="eyebrow">Xeno-canto · Guatemala</p><h1>Aves de Guatemala</h1><p>Registros de campo compartidos por la comunidad de grabadores.</p></section>
      {status === 'loading' && <LoadingState />}
      {status === 'error' && <ErrorState message={error} onRetry={onRetry} />}
      {status === 'empty' && <div className="status-panel"><span className="status-icon" aria-hidden="true">○</span><h2>No se encontraron registros de aves.</h2><p>Intenta consultar de nuevo más tarde.</p><button className="button button-secondary" type="button" onClick={onRetry}>Volver a cargar</button></div>}
      {status === 'success' && <>
        <div className="results-meta"><span>{recordings.length} registros disponibles</span><span>Mostrando {Math.min(visibleCount, recordings.length)}</span></div>
        <section className="bird-list" aria-label="Registros de aves">
          {recordings.slice(0, visibleCount).map((recording, index) => <BirdCard key={recording.id || `${recording.en}-${index}`} recording={recording} />)}
        </section>
        {visibleCount < recordings.length && <div className="more-wrap"><button className="button button-secondary" type="button" onClick={onShowMore}>Ver más <span aria-hidden="true">↓</span></button></div>}
      </>}
    </main>
  );
}
