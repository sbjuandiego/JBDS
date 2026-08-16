import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';

function Home() {
  const stats = [
    { label: 'Software Verificado', value: '100%' },
    { label: 'Velocidad de Descarga', value: '10 Gbps' },
    { label: 'Actualizaciones', value: '2026 Ready' },
    { label: 'Soporte Técnico', value: '24/7' }
  ];

  const features = [
    {
      title: 'Suite de Adobe Completa',
      desc: 'Herramientas profesionales de diseño, edición de video y efectos visuales con guías de instalación paso a paso.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
          <path d="M2 2l7.586 7.586"></path>
          <circle cx="11" cy="11" r="2"></circle>
        </svg>
      ),
      link: '/downloads?cat=adobe'
    },
    {
      title: 'Microsoft Office & Productividad',
      desc: 'Aplicaciones ofimáticas esenciales para potenciar tu rendimiento académico, laboral y profesional.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
      ),
      link: '/downloads?cat=office'
    },
    {
      title: 'Sistemas Operativos Windows',
      desc: 'Imágenes oficiales y entornos limpios optimizados para la máxima estabilidad de tu equipo.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      ),
      link: '/downloads?cat=windows'
    }
  ];

  return (
    <PageTransition>
      <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Hero Section */}
        <div className="glass-panel" style={{ textAlign: 'center', padding: '70px 30px', position: 'relative', overflow: 'hidden' }}>
          
          {/* Sutil brillo de fondo */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '300px',
            height: '300px',
            background: 'rgba(34, 197, 94, 0.15)',
            filter: 'blur(80px)',
            borderRadius: '50%',
            zIndex: 0
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <span style={{
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              color: '#22c55e',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              display: 'inline-block',
              marginBottom: '20px'
            }}>
              El Estándar Profesional 2026
            </span>

            <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '20px', lineHeight: '1.2' }}>
              JBDS <span style={{ color: '#22c55e' }}>PRO SERVICES</span>
            </h1>

            <p style={{ fontSize: '1.2rem', color: '#aaa', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px auto', lineHeight: '1.6' }}>
              La plataforma definitiva para acceder a herramientas de software de alto rendimiento, guías de instalación expertas y recursos optimizados para tu flujo de trabajo.
            </p>

            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/downloads?cat=all" className="btn-neon">
                Explorar Catálogo
              </Link>
              <Link to="/about" className="btn-outline">
                Conocer Más
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginTop: '40px'
        }}>
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              className="glass-panel" 
              whileHover={{ translateY: -5 }}
              style={{ textAlign: 'center', padding: '25px' }}
            >
              <h3 style={{ fontSize: '2rem', color: '#22c55e', margin: '0 0 5px 0', fontWeight: 800 }}>{stat.value}</h3>
              <p style={{ color: '#888', margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Features Grid */}
        <div style={{ marginTop: '60px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>Categorías Principales</h2>
            <p style={{ color: '#888' }}>Soluciones diseñadas para cubrir cada necesidad de tu entorno digital.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
            {features.map((feat, idx) => (
              <motion.div 
                key={idx}
                className="glass-panel"
                whileHover={{ scale: 1.02 }}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '35px' }}
              >
                <div>
                  <div style={{ 
                    width: '55px', 
                    height: '55px', 
                    background: 'rgba(34, 197, 94, 0.1)', 
                    border: '1px solid rgba(34, 197, 94, 0.3)', 
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#22c55e',
                    marginBottom: '20px' 
                  }}>
                    {feat.icon}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#fff' }}>{feat.title}</h3>
                  <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '25px' }}>{feat.desc}</p>
                </div>
                <Link to={feat.link} style={{ color: '#22c55e', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}>
                  Ver herramientas →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </PageTransition>
  );
}

export default Home;