export default function Home({ onLoad }) {
  return (
    <main id="inicio" className="home-view">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Universidad Galileo · Actividad No. 5</p>
          <h1 id="home-title">Aves de <span>Guatemala</span></h1>
          <p className="hero-description">Aplicación web móvil para consultar registros de aves de Guatemala.</p>
          <div className="student-card"><span className="student-label">Desarrollado por</span><strong>Elmer Leonel De La Cruz Fuentes</strong><span>Carné 25001787</span></div>
          <button className="button button-primary load-button" type="button" onClick={onLoad}>Cargar aves <span aria-hidden="true">→</span></button>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="sun" /><div className="bird-silhouette">✦</div><div className="branch branch-one" /><div className="branch branch-two" /><span className="art-caption">Biodiversidad sonora</span></div>
      </section>
      <section className="intro-strip" aria-label="Acerca de AppBird"><span className="strip-mark">01</span><p>Una ventana sencilla a las voces que habitan nuestros paisajes.</p><span className="strip-source">Datos de Xeno-canto</span></section>
    </main>
  );
}
