export default function Header({ onHome, isHome }) {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" onClick={(event) => { event.preventDefault(); onHome(); }} aria-label="AppBird, ir al inicio">
        <span className="brand-mark" aria-hidden="true">A</span><span>AppBird</span>
      </a>
      <span className="header-note">Explora los sonidos de Guatemala</span>
      {!isHome && <button className="text-button" type="button" onClick={onHome}>Inicio</button>}
    </header>
  );
}
