export default function ErrorState({ message, onRetry }) {
  return <div className="status-panel error-panel" role="alert"><span className="status-icon" aria-hidden="true">!</span><h2>No fue posible cargar la información de las aves.</h2><p>{message}</p><button className="button button-primary" type="button" onClick={onRetry}>Reintentar</button></div>;
}
