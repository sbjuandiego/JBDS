import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';

function About() {
  const values = [
    { name: 'Innovación Constante', desc: 'Actualización permanente para ofrecer siempre las versiones más recientes y eficientes.' },
    { name: 'Seguridad y Confianza', desc: 'Verificación estricta en cada recurso para garantizar entornos limpios y estables.' },
    { name: 'Diseño Minimalista', desc: 'Interfaces intuitivas y elegantes basadas en estética oscura y glassmorphism.' },
    { name: 'Soporte y Utilidad', desc: 'Enfoque práctico para resolver necesidades reales de optimización y desarrollo.' }
  ];

  return (
    <PageTransition>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '100px 20px 60px 20px', color: '#fff', fontFamily: 'system-ui', boxSizing: 'border-box' }}>
        
        {/* Banner Principal / Sobre el Proyecto */}
        <div className="glass-panel" style={{ 
          padding: '50px 40px', 
          position: 'relative', 
          overflow: 'hidden',
          borderRadius: '28px',
          backgroundColor: '#101010',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '40px'
        }}>
          {/* Brillo decorativo */}
          <div style={{
            position: 'absolute',
            top: '20%',
            right: '10%',
            width: '300px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.15) 0%, transparent 70%)',
            filter: 'blur(50px)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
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
              Sobre el Proyecto
            </span>

            <h1 style={{ 
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', 
              fontWeight: 900, 
              marginBottom: '20px',
              letterSpacing: '-1px'
            }}>
              Conoce la visión detrás de <span style={{ 
                background: 'linear-gradient(135deg, #22c55e 0%, #4ade80 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>JBDS</span>
            </h1>

            <p style={{ 
              color: '#9ca3af', 
              fontSize: '1.05rem', 
              lineHeight: '1.7', 
              marginBottom: '20px' 
            }}>
              <strong style={{ color: '#fff' }}>JBDS PRO SERVICES</strong> nació de la pasión por la tecnología, el deseo de innovar y la creación de experiencias digitales inmersivas con una estética moderna basada en tonos oscuros y glassmorphism.
            </p>

            <p style={{ 
              color: '#9ca3af', 
              fontSize: '1.05rem', 
              lineHeight: '1.7',
              margin: 0 
            }}>
              El objetivo principal de esta plataforma es centralizar herramientas esenciales de software y desarrollo, construyendo espacios rápidos y eficientes que faciliten el acceso a recursos optimizados y guías detalladas para ayudar a la comunidad.
            </p>
          </div>
        </div>

        {/* Apartado del Creador: Juan Diego Solano Bermeo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass-panel" 
          style={{ 
            padding: '50px 40px', 
            borderRadius: '28px',
            backgroundColor: '#101010',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            marginBottom: '40px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Brillo sutil de fondo */}
          <div style={{
            position: 'absolute',
            bottom: '-20%',
            left: '-10%',
            width: '250px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', marginBottom: '20px' }}>
              <div>
                <span style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.12)',
                  color: '#22c55e',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  padding: '4px 14px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  display: 'inline-block',
                  marginBottom: '10px'
                }}>
                  Lead Developer & Fundador
                </span>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900, margin: 0, color: '#fff', letterSpacing: '-0.5px' }}>
                  Juan Diego Solano Bermeo
                </h2>
              </div>
            </div>

            <p style={{ color: '#9ca3af', fontSize: '1.02rem', lineHeight: '1.7', marginBottom: '20px' }}>
              Como <strong style={{ color: '#fff' }}>Lead Developer</strong> y creador principal de este proyecto, me he propuesto liderar la arquitectura y el diseño de la plataforma con un firme propósito: <strong style={{ color: '#fff' }}>ayudar, innovar y aportar valor real</strong> a través de la tecnología.
            </p>

            <p style={{ color: '#9ca3af', fontSize: '1.02rem', lineHeight: '1.7', margin: 0 }}>
              Comprometido con la constante evolución digital, busco que cada herramienta dentro de JBDS ofrezca soluciones prácticas, un rendimiento impecable y una experiencia orientada a superar las expectativas de quienes nos visitan.
            </p>
          </div>
        </motion.div>

        {/* Pilares y Principios del Proyecto */}
        <div style={{ marginBottom: '50px' }}>
          <div style={{ textAlign: 'center', marginBottom: '35px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.5px' }}>Filosofía y Pilares</h2>
            <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>Los valores fundamentales que guían cada aspecto de este desarrollo.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                whileHover={{ 
                  y: -5,
                  borderColor: 'rgba(34, 197, 94, 0.5)',
                  boxShadow: '0 10px 30px rgba(34, 197, 94, 0.15)',
                  backgroundColor: 'rgba(34, 197, 94, 0.02)'
                }}
                transition={{ duration: 0.2 }}
                style={{
                  backgroundColor: '#101010',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '1.05rem', color: '#fff', fontWeight: 700 }}>{val.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#9ca3af', lineHeight: '1.5' }}>{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sección de Contacto o Llamado a la Acción */}
        <div className="glass-panel" style={{ 
          padding: '40px', 
          textAlign: 'center',
          borderRadius: '24px',
          backgroundColor: '#101010',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px' }}>¿Quieres explorar lo que hemos construido?</h3>
          <p style={{ color: '#9ca3af', fontSize: '0.95rem', marginBottom: '25px', maxWidth: '500px', margin: '0 auto 25px auto' }}>
            Navega por el catálogo de herramientas y descubre todo lo que JBDS tiene preparado para este año.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ display: 'inline-block' }}>
            <Link to="/" style={{
              backgroundColor: '#22c55e',
              color: '#000',
              padding: '12px 28px',
              borderRadius: '14px',
              fontWeight: 800,
              textDecoration: 'none',
              display: 'inline-block',
              boxShadow: '0 4px 20px rgba(34, 197, 94, 0.3)'
            }}>
              Volver al Inicio
            </Link>
          </motion.div>
        </div>

      </div>
    </PageTransition>
  );
}

export default About;