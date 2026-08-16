import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [modalContent, setModalContent] = useState<{ title: string; text: string } | null>(null);
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  const openModal = (type: 'privacy' | 'terms') => {
    if (type === 'privacy') {
      setModalContent({
        title: 'Política de Privacidad',
        text: 'En JBDS Services protegemos tus datos personales y garantizamos el uso seguro de nuestra plataforma, descargas y servicios de software. Toda la información recopilada es tratada con estricta confidencialidad.'
      });
    } else {
      setModalContent({
        title: 'Términos de Servicio',
        text: 'El uso de nuestros sistemas implica la aceptación de las normativas de desarrollo, uso de software y soporte técnico establecidos. Queda prohibida la redistribución no autorizada de los recursos alojados en la plataforma.'
      });
    }
  };

  const closeModal = () => setModalContent(null);

  return (
    <footer style={{
      backgroundColor: '#0a0a0a',
      color: '#ffffff',
      padding: '50px 20px 30px 20px',
      marginTop: 'auto',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Brillo decorativo superior */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '400px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.5), transparent)',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        textAlign: 'center'
      }}>
        
        {/* Logo y Marca con Glassmorphism sutil */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          style={{ 
            display: 'flex', 
            alignItem: 'center', 
            gap: '12px',
            padding: '8px 20px',
            borderRadius: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}
        >
          <img 
            src="/logo2.png" 
            alt="JBDS Services Logo" 
            style={{ height: '32px', objectFit: 'contain' }} 
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span style={{ fontWeight: '800', fontSize: '1.15rem', color: '#22c55e', letterSpacing: '1.5px' }}>
            JBDS SERVICES
          </span>
        </motion.div>

        <p style={{ margin: 0, fontSize: '0.9rem', color: '#9ca3af', maxWidth: '500px', lineHeight: '1.6' }}>
          Soluciones de software, desarrollo tecnológico y recursos optimizados con altos estándares de calidad e innovación.
        </p>
        
        {/* Botones de Redes Sociales (Framer Motion y Efectos Pro) */}
        <div style={{ display: 'flex', gap: '18px', justifyContent: 'center', alignItems: 'center', marginTop: '5px' }}>
          
          {/* Correo */}
          <motion.a 
            href="mailto:contacto@jbdsservices.com" 
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              ...iconButtonStyle,
              borderColor: hoveredIcon === 'mail' ? '#22c55e' : 'rgba(255, 255, 255, 0.1)',
              boxShadow: hoveredIcon === 'mail' ? '0 8px 25px rgba(34, 197, 94, 0.3)' : 'none',
              backgroundColor: hoveredIcon === 'mail' ? 'rgba(34, 197, 94, 0.08)' : '#121212'
            }}
            onMouseEnter={() => setHoveredIcon('mail')}
            onMouseLeave={() => setHoveredIcon(null)}
            title="Correo Electrónico"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
          </motion.a>

          {/* WhatsApp */}
          <motion.a 
            href="https://wa.me/" 
            target="_blank" 
            rel="noopener noreferrer" 
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              ...iconButtonStyle,
              borderColor: hoveredIcon === 'wa' ? '#25D366' : 'rgba(255, 255, 255, 0.1)',
              boxShadow: hoveredIcon === 'wa' ? '0 8px 25px rgba(37, 211, 102, 0.3)' : 'none',
              backgroundColor: hoveredIcon === 'wa' ? 'rgba(37, 211, 102, 0.08)' : '#121212'
            }}
            onMouseEnter={() => setHoveredIcon('wa')}
            onMouseLeave={() => setHoveredIcon(null)}
            title="WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </motion.a>

          {/* Instagram */}
          <motion.a 
            href="https://instagram.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              ...iconButtonStyle,
              borderColor: hoveredIcon === 'ig' ? '#E1306C' : 'rgba(255, 255, 255, 0.1)',
              boxShadow: hoveredIcon === 'ig' ? '0 8px 25px rgba(225, 48, 108, 0.3)' : 'none',
              backgroundColor: hoveredIcon === 'ig' ? 'rgba(225, 48, 108, 0.08)' : '#121212'
            }}
            onMouseEnter={() => setHoveredIcon('ig')}
            onMouseLeave={() => setHoveredIcon(null)}
            title="Instagram"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </motion.a>
        </div>

        {/* Enlaces Legales Interactivos */}
        <div style={{ display: 'flex', gap: '30px', marginTop: '5px' }}>
          <button 
            onClick={() => openModal('privacy')} 
            style={linkButtonStyle}
            className="footer-link"
          >
            Política de Privacidad
          </button>
          <button 
            onClick={() => openModal('terms')} 
            style={linkButtonStyle}
            className="footer-link"
          >
            Términos de Servicio
          </button>
        </div>
        
        <div style={{ width: '100%', maxWidth: '800px', height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.06)', margin: '10px 0' }} />

        <p style={{ margin: 0, fontSize: '0.8rem', color: '#6b7280', letterSpacing: '0.5px', fontWeight: 500 }}>
          © {new Date().getFullYear()} JBDS Services. Todos los derechos reservados. Diseñado con enfoque Pro.
        </p>
      </div>

      {/* Ventana Modal con Animación Framer Motion y Glassmorphism */}
      <AnimatePresence>
        {modalContent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={modalOverlayStyle} 
            onClick={closeModal}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={modalBoxStyle} 
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabecera del modal */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <h3 style={{ color: '#22c55e', margin: 0, fontSize: '1.3rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
                  {modalContent.title}
                </h3>
                <motion.button 
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeModal} 
                  style={xCloseBtnStyle} 
                  title="Cerrar"
                >
                  ✕
                </motion.button>
              </div>

              {/* Contenido */}
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#9ca3af', margin: '0 0 25px 0' }}>
                {modalContent.text}
              </p>

              {/* Botón de acción inferior */}
              <motion.button 
                whileHover={{ scale: 1.02, boxShadow: '0 6px 20px rgba(34, 197, 94, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                onClick={closeModal} 
                style={actionBtnStyle}
              >
                Entendido
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

// Estilos de la interfaz
const iconButtonStyle: React.CSSProperties = {
  color: '#ccc',
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  cursor: 'pointer',
  transition: 'border-color 0.2s, background-color 0.2s'
};

const linkButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#9ca3af',
  cursor: 'pointer',
  fontSize: '0.88rem',
  textDecoration: 'underline',
  padding: 0,
  transition: 'color 0.2s, text-shadow 0.2s'
};

// Estilos avanzados para el modal (Efecto Glassmorphism y diseño SaaS oscuro)
const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1100,
  padding: '20px'
};

const modalBoxStyle: React.CSSProperties = {
  backgroundColor: '#101010',
  backgroundImage: 'radial-gradient(circle at top right, rgba(34, 197, 94, 0.08), transparent 60%)',
  padding: '35px',
  borderRadius: '24px',
  maxWidth: '480px',
  width: '100%',
  border: '1px solid rgba(34, 197, 94, 0.3)',
  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.9), 0 0 30px rgba(34, 197, 94, 0.15)',
  textAlign: 'left',
  position: 'relative'
};

const xCloseBtnStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: '#9ca3af',
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  fontSize: '0.9rem'
};

const actionBtnStyle: React.CSSProperties = {
  backgroundColor: '#22c55e',
  color: '#000000',
  border: 'none',
  padding: '12px 24px',
  borderRadius: '12px',
  fontWeight: '800',
  fontSize: '0.95rem',
  cursor: 'pointer',
  width: '100%',
  boxShadow: '0 4px 15px rgba(34, 197, 94, 0.3)'
};

export default Footer;