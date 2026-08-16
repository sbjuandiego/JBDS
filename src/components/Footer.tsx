import { useState } from 'react';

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
      padding: '40px 20px 25px 20px',
      marginTop: 'auto',
      borderTop: '1px solid #222',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        textAlign: 'center'
      }}>
        
        {/* Logo Secundario y Marca */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src="/logo2.png" 
            alt="JBDS Services Logo" 
            style={{ height: '35px', objectFit: 'contain' }} 
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span style={{ fontWeight: '700', fontSize: '1.1rem', color: '#22c55e', letterSpacing: '1.5px' }}>
            JBDS SERVICES
          </span>
        </div>

        <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.6, maxWidth: '450px', lineHeight: '1.4' }}>
          Soluciones de software y desarrollo tecnológico con altos estándares de calidad.
        </p>
        
        {/* Botones de Redes Sociales (Iconos SVG y Animación Hover) */}
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center', marginTop: '5px' }}>
          
          {/* Correo */}
          <a 
            href="mailto:contacto@jbdsservices.com" 
            style={{
              ...iconButtonStyle,
              transform: hoveredIcon === 'mail' ? 'translateY(-4px) scale(1.1)' : 'translateY(0) scale(1)',
              borderColor: hoveredIcon === 'mail' ? '#22c55e' : '#222',
              boxShadow: hoveredIcon === 'mail' ? '0 5px 15px rgba(34, 197, 94, 0.25)' : 'none'
            }}
            onMouseEnter={() => setHoveredIcon('mail')}
            onMouseLeave={() => setHoveredIcon(null)}
            title="Correo Electrónico"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
          </a>

          {/* WhatsApp */}
          <a 
            href="https://wa.me/" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{
              ...iconButtonStyle,
              transform: hoveredIcon === 'wa' ? 'translateY(-4px) scale(1.1)' : 'translateY(0) scale(1)',
              borderColor: hoveredIcon === 'wa' ? '#25D366' : '#222',
              boxShadow: hoveredIcon === 'wa' ? '0 5px 15px rgba(37, 211, 102, 0.25)' : 'none'
            }}
            onMouseEnter={() => setHoveredIcon('wa')}
            onMouseLeave={() => setHoveredIcon(null)}
            title="WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a 
            href="https://instagram.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{
              ...iconButtonStyle,
              transform: hoveredIcon === 'ig' ? 'translateY(-4px) scale(1.1)' : 'translateY(0) scale(1)',
              borderColor: hoveredIcon === 'ig' ? '#E1306C' : '#222',
              boxShadow: hoveredIcon === 'ig' ? '0 5px 15px rgba(225, 48, 108, 0.25)' : 'none'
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
          </a>
        </div>

        {/* Enlaces Legales Funcionales */}
        <div style={{ display: 'flex', gap: '25px', marginTop: '10px' }}>
          <button 
            onClick={() => openModal('privacy')} 
            style={linkButtonStyle}
          >
            Política de Privacidad
          </button>
          <button 
            onClick={() => openModal('terms')} 
            style={linkButtonStyle}
          >
            Términos de Servicio
          </button>
        </div>
        
        <div style={{ width: '100%', maxWidth: '800px', height: '1px', backgroundColor: '#1a1a1a', margin: '5px 0' }} />

        <p style={{ margin: 0, fontSize: '0.75rem', opacity: 0.4, letterSpacing: '0.5px' }}>
          © {new Date().getFullYear()} JBDS Services. Todos los derechos reservados.
        </p>
      </div>

      {/* Ventana Modal / Burbuja Estilizada con Glassmorphism */}
      {modalContent && (
        <div style={modalOverlayStyle} onClick={closeModal}>
          <div style={modalBoxStyle} onClick={(e) => e.stopPropagation()}>
            {/* Cabecera del modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ color: '#22c55e', margin: 0, fontSize: '1.25rem', fontWeight: '600' }}>
                {modalContent.title}
              </h3>
              <button onClick={closeModal} style={xCloseBtnStyle} title="Cerrar">
                ✕
              </button>
            </div>

            {/* Contenido */}
            <p style={{ fontSize: '0.92rem', lineHeight: '1.6', color: '#b3b3b3', margin: '0 0 25px 0' }}>
              {modalContent.text}
            </p>

            {/* Botón de acción inferior */}
            <button onClick={closeModal} style={actionBtnStyle}>
              Entendido
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

// Estilos de la interfaz
const iconButtonStyle: React.CSSProperties = {
  backgroundColor: '#121212',
  color: '#ccc',
  width: '42px',
  height: '42px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  border: '1px solid #222',
  cursor: 'pointer',
  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
};

const linkButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#888',
  cursor: 'pointer',
  fontSize: '0.8rem',
  textDecoration: 'underline',
  padding: 0,
  transition: 'color 0.2s'
};

// Estilos avanzados para el modal (Efecto Glassmorphism y diseño SaaS oscuro)
const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundColor: 'rgba(0, 0, 0, 0.75)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1100,
  padding: '20px'
};

const modalBoxStyle: React.CSSProperties = {
  backgroundColor: 'rgba(15, 15, 15, 0.95)',
  backgroundImage: 'linear-gradient(to bottom right, rgba(34, 197, 94, 0.05), transparent)',
  padding: '30px',
  borderRadius: '16px',
  maxWidth: '450px',
  width: '100%',
  border: '1px solid rgba(34, 197, 94, 0.2)',
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(34, 197, 94, 0.1)',
  textAlign: 'left',
  position: 'relative'
};

const xCloseBtnStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: '#888',
  width: '30px',
  height: '30px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  fontSize: '0.9rem',
  transition: 'all 0.2s'
};

const actionBtnStyle: React.CSSProperties = {
  backgroundColor: '#22c55e',
  color: '#000000',
  border: 'none',
  padding: '10px 24px',
  borderRadius: '8px',
  fontWeight: '600',
  fontSize: '0.9rem',
  cursor: 'pointer',
  width: '100%',
  transition: 'all 0.2s',
  boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)'
};

export default Footer;