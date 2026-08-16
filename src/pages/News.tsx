import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';

function News() {
  const newsList = [
    { 
      id: 1, 
      title: '¡Plataforma Actualizada a Versión 2026!', 
      content: 'Hemos mejorado todos los servidores de descarga, optimizado el rendimiento general y rediseñado la interfaz con efectos glassmorphism avanzados.', 
      author: 'Juan Diego Solano Bermeo',
      date: 'Agosto 2026',
      badge: 'Principal'
    },
    { 
      id: 2, 
      title: 'Lanzamiento Oficial de Nuevas Herramientas', 
      content: 'Ya se encuentran disponibles utilidades de software actualizadas, guías paso a paso optimizadas y recursos de alto rendimiento para desarrolladores.', 
      author: 'JBDS Team',
      date: 'Agosto 2026',
      badge: 'Actualización'
    },
    { 
      id: 3, 
      title: 'Seguridad y Estabilidad Reforzadas', 
      content: 'Implementamos nuevas capas de verificación y filtros inteligentes para garantizar entornos de descarga limpios, estables y seguros.', 
      author: 'Juan Diego Solano Bermeo',
      date: 'Julio 2026',
      badge: 'Sistema'
    }
  ];

  return (
    <PageTransition>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '100px 20px 60px 20px', color: '#fff', fontFamily: 'system-ui', boxSizing: 'border-box' }}>
        
        {/* Cabecera de la sección */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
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
            display: 'inline-block',
            marginBottom: '16px',
            backdropFilter: 'blur(10px)'
          }}>
            Centro de Novedades
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 900, marginBottom: '12px', letterSpacing: '-1px' }}>
            Noticias y Actualizaciones
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Mantente al día con los últimos lanzamientos, mejoras de rendimiento y anuncios importantes de JBDS.
          </p>
        </div>

        {/* Lista de Noticias en Grid */}
        <div style={{ display: 'grid', gap: '24px' }}>
          {newsList.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ 
                borderColor: 'rgba(34, 197, 94, 0.5)',
                boxShadow: '0 10px 30px rgba(34, 197, 94, 0.12)',
                backgroundColor: 'rgba(16, 16, 16, 0.95)'
              }}
              className="glass-panel"
              style={{
                backgroundColor: '#101010',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '24px',
                padding: '30px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Encabezado de la tarjeta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                <span style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.12)',
                  color: '#22c55e',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px'
                }}>
                  {item.badge}
                </span>
                <span style={{ color: '#6b7280', fontSize: '0.85rem', fontWeight: 500 }}>
                  {item.date}
                </span>
              </div>

              <h3 style={{ marginTop: 0, marginBottom: '12px', fontSize: '1.4rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }}>
                {item.title}
              </h3>

              <p style={{ color: '#9ca3af', lineHeight: '1.7', fontSize: '1rem', marginBottom: '20px' }}>
                {item.content}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '16px' }}>
                <span style={{ color: '#22c55e', fontWeight: 700, fontSize: '0.88rem' }}>
                  Por: {item.author}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </PageTransition>
  );
}

export default News;