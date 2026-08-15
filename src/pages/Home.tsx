import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';

function Home() {
  return (
    <PageTransition>
      <div style={{ textAlign: 'center', padding: '80px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ padding: '60px 40px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '20px' }}>
            JBDS <span style={{ color: '#22c55e' }}>PRO SERVICES</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#aaa', marginBottom: '40px' }}>
            El estándar profesional definitivo para tu flujo de trabajo y herramientas de software.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/downloads" className="btn-neon">Explorar Software</Link>
            <Link to="/news" className="btn-outline">Ver Noticias</Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Home;