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
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px 40px 20px', color: '#fff', fontFamily: 'system-ui', boxSizing: 'border-box' }}>
        
        {/* Hero Section */}
        <div className="glass-panel" style={{ 
          textAlign: 'center', 
          padding: '80px 30px', 
          position: 'relative', 
          overflow: 'hidden',
          borderRadius: '28px',
          backgroundColor: '#101010',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          
          {/* Sutil brillo de fondo */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '400px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            
            {/* Insignia superior */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                color: '#22c55e',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                padding: '6px 16px',
                borderRadius: '30px',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backdropFilter: 'blur(10px)'
              }}>
                <span style={{
                  width: '7px',
                  height: '7px',
                  backgroundColor: '#22c55e',
                  borderRadius: '50%',
                  boxShadow: '0 0 8px #22c55e',
                  display: 'inline-block'
                }} />
                El Estándar Profesional 2026
              </span>
            </div>

            {/* Título Principal */}
            <h1 style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', 
              fontWeight: 900, 
              marginBottom: '20px', 
              lineHeight: '1.1',
              letterSpacing: '-1.5px'
            }}>
              JBDS <span style={{ 
                background: 'linear-gradient(135deg, #22c55e 0%, #4ade80 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>PRO SERVICES</span>
            </h1>

            {/* Descripción */}
            <p style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.15rem)', 
              color: '#9ca3af', 
              marginBottom: '30px', 
              maxWidth: '680px', 
              margin: '0 auto 30px auto', 
              lineHeight: '1.6' 
            }}>
              La plataforma definitiva para acceder a herramientas de software de alto rendimiento, guías de instalación expertas y recursos optimizados para tu flujo de trabajo.
            </p>

            {/* Botones de Acción */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/downloads?cat=all" style={{
                  backgroundColor: '#22c55e',
                  color: '#000',
                  padding: '14px 28px',
                  borderRadius: '14px',
                  fontWeight: 800,
                  textDecoration: 'none',
                  display: 'inline-block',
                  boxShadow: '0 4px 20px rgba(34, 197, 94, 0.3)'
                }}>
                  Explorar Catálogo
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/about" style={{
                  backgroundColor: 'rgba(25, 25, 25, 0.75)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  padding: '14px 28px',
                  borderRadius: '14px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-block',
                  backdropFilter: 'blur(10px)'
                }}>
                  Conocer Más
                </Link>
              </motion.div>
            </div>

            {/* Acceso Rápido / Tendencias */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '30px', alignItems: 'center' }}>
              <span style={{ color: '#9ca3af', fontSize: '0.85rem', fontWeight: 600 }}>Tendencias:</span>
              {['Windows 11 Pro', 'Adobe Photoshop', 'Office 2026', 'Visual Studio Code'].map((tag, idx) => (
                <Link key={idx} to="/downloads?search=popular" style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  color: '#d1d5db',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'all 0.2s'
                }}>
                  {tag}
                </Link>
              ))}
            </div>

          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginTop: '30px'
        }}>
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ 
                y: -5,
                borderColor: 'rgba(34, 197, 94, 0.5)',
                boxShadow: '0 10px 30px rgba(34, 197, 94, 0.15)'
              }}
              transition={{ duration: 0.2 }}
              style={{ 
                textAlign: 'center', 
                padding: '24px',
                backgroundColor: '#101010',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '20px'
              }}
            >
              <h3 style={{ fontSize: '2.2rem', color: '#22c55e', margin: '0 0 6px 0', fontWeight: 900, letterSpacing: '-1px' }}>{stat.value}</h3>
              <p style={{ color: '#9ca3af', margin: 0, fontSize: '0.88rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tarjeta de Garantía de Seguridad (Trust Banner) */}
        <motion.div 
          whileHover={{ borderColor: 'rgba(34, 197, 94, 0.4)' }}
          style={{ 
            marginTop: '30px',
            padding: '24px 30px', 
            backgroundColor: '#101010', 
            border: '1px solid rgba(255, 255, 255, 0.1)', 
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '44px',
              height: '44px',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#22c55e',
              flexShrink: 0
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <div>
              <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 4px 0' }}>Entornos Libres de Malware</h4>
              <p style={{ color: '#9ca3af', fontSize: '0.88rem', margin: 0 }}>Cada paquete de software es analizado y verificado para garantizar instalaciones limpias.</p>
            </div>
          </div>
          <span style={{ color: '#22c55e', fontSize: '0.85rem', fontWeight: 700, backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '6px 12px', borderRadius: '8px' }}>
            Protocolo Seguro 2026
          </span>
        </motion.div>

        {/* Features Grid */}
        <div style={{ marginTop: '70px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '10px', fontWeight: 800, letterSpacing: '-0.5px' }}>Categorías Principales</h2>
            <p style={{ color: '#9ca3af', fontSize: '1rem' }}>Soluciones diseñadas para cubrir cada necesidad de tu entorno digital.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {features.map((feat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ 
                  y: -6,
                  scale: 1.015,
                  borderWidth: '2px',
                  borderColor: 'rgba(34, 197, 94, 0.8)', 
                  boxShadow: '0 12px 40px rgba(34, 197, 94, 0.25), inset 0 0 15px rgba(34, 197, 94, 0.08)' 
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between', 
                  padding: '32px',
                  backgroundColor: '#101010',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '24px',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div>
                  <div style={{ 
                    width: '52px', 
                    height: '52px', 
                    background: 'rgba(34, 197, 94, 0.1)', 
                    border: '1px solid rgba(34, 197, 94, 0.3)', 
                    borderRadius: '14px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#22c55e',
                    marginBottom: '22px' 
                  }}>
                    {feat.icon}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '12px', color: '#fff', fontWeight: '800', letterSpacing: '-0.5px' }}>{feat.title}</h3>
                  <p style={{ color: '#9ca3af', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '30px' }}>{feat.desc}</p>
                </div>

                <Link to={feat.link} style={{ 
                  color: '#22c55e', 
                  textDecoration: 'none', 
                  fontWeight: 700, 
                  fontSize: '0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  width: 'fit-content'
                }}>
                  Ver herramientas →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mini FAQ Section */}
        <div style={{ marginTop: '70px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '10px', fontWeight: 800 }}>¿Tienes Dudas?</h2>
            <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>Respuestas rápidas sobre el acceso y uso de los recursos.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            <div style={{ backgroundColor: '#101010', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '24px', borderRadius: '20px' }}>
              <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>¿Las descargas incluyen guías?</h4>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>Sí, cada software cuenta con instrucciones detalladas paso a paso para asegurar una correcta activación y configuración.</p>
            </div>
            <div style={{ backgroundColor: '#101010', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '24px', borderRadius: '20px' }}>
              <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>¿Con qué frecuencia se actualizan?</h4>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>El catálogo se renueva de forma constante para ofrecer siempre las versiones más recientes listas para el año en curso.</p>
            </div>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}

export default Home;