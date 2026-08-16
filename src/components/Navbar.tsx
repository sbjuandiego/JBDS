import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const categories = [
    { name: 'Todas', path: '/downloads?cat=all' },
    { name: 'Adobe Suite', path: '/downloads?cat=adobe' },
    { name: 'Microsoft Office', path: '/downloads?cat=office' },
    { name: 'Windows OS', path: '/downloads?cat=windows' },
    { name: 'Otros Programas', path: '/downloads?cat=otros' }
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        style={{
          position: 'fixed',
          top: '25px',
          left: '20px',
          right: '20px',
          maxWidth: '1020px',
          margin: '0 auto',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 28px',
          background: 'rgba(10, 10, 10, 0.7)',
          backdropFilter: 'blur(25px)',
          WebkitBackdropFilter: 'blur(25px)',
          border: '1px solid rgba(34, 197, 94, 0.2)',
          borderRadius: '50px',
          boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)'
        }}
        className="jbds-main-navbar"
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img 
            src="/logo.png" 
            alt="JBDS Pro Services" 
            style={{ height: '34px', objectFit: 'contain' }} 
          />
        </Link>

        {/* --- Escritorio --- */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '40px',
          padding: '5px',
          gap: '4px'
        }} className="desktop-nav-links-container">
          <Link to="/" style={linkStyle(location.pathname === '/')}>
            Inicio
          </Link>

          <div 
            style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link 
              to="/downloads?cat=all" 
              style={linkStyle(location.pathname === '/downloads' || location.pathname.startsWith('/guide'))}
            >
              Software <span style={{ fontSize: '0.7rem' }}>▾</span>
            </Link>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 14px)',
                    left: '0',
                    background: 'rgba(10, 10, 10, 0.85)',
                    backdropFilter: 'blur(30px)',
                    WebkitBackdropFilter: 'blur(30px)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '16px',
                    padding: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    minWidth: '190px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.7)',
                    zIndex: 1100
                  }}
                >
                  {categories.map((cat, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        navigate(cat.path);
                        setDropdownOpen(false);
                      }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#bbb',
                        textAlign: 'left',
                        padding: '10px 15px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(34, 197, 94, 0.15)';
                        e.currentTarget.style.color = '#22c55e';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = '#bbb';
                      }}
                    >
                      {cat.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/about" style={linkStyle(location.pathname === '/about')}>
            Información
          </Link>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-right-actions">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/news" 
              title="Novedades"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                background: location.pathname === '/news' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.05)', 
                border: location.pathname === '/news' ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid rgba(255, 255, 255, 0.12)', 
                color: location.pathname === '/news' ? '#22c55e' : '#fff',
                textDecoration: 'none',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </Link>
          </motion.div>

          <Link to="/downloads?cat=all" className="btn-neon" style={{ padding: '11px 22px', fontSize: '0.88rem' }}>
            Obtener Acceso
          </Link>
        </div>

        {/* --- Móvil --- */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-sandwich-toggle"
          style={{
            display: 'none',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '12px',
            color: '#fff',
            padding: '10px 12px',
            cursor: 'pointer',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {mobileMenuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </motion.nav>

      {/* Menú Desplegable Móvil */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '90px',
              left: '20px',
              right: '20px',
              background: 'rgba(12, 12, 12, 0.95)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(34, 197, 94, 0.25)',
              borderRadius: '24px',
              padding: '20px',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)'
            }}
            className="mobile-dropdown-menu-container"
          >
            <Link to="/" style={mobileItemStyle(location.pathname === '/')}>
              <span>Inicio</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            </Link>

            <Link to="/downloads?cat=all" style={mobileItemStyle(location.pathname.startsWith('/downloads'))}>
              <span>Software & Descargas</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            </Link>

            <Link to="/about" style={mobileItemStyle(location.pathname === '/about')}>
              <span>Información</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            </Link>

            <Link to="/news" style={mobileItemStyle(location.pathname === '/news')}>
              <span>Novedades</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            </Link>

            <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '4px 0' }} />

            <Link 
              to="/downloads?cat=all" 
              className="btn-neon" 
              style={{ textAlign: 'center', padding: '12px', fontSize: '0.95rem', display: 'block' }}
            >
              Obtener Acceso
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 850px) {
          .desktop-nav-links-container,
          .desktop-right-actions {
            display: none !important;
          }
          .mobile-sandwich-toggle {
            display: flex !important;
          }
          .jbds-main-navbar {
            padding: 12px 20px !important;
            top: 15px !important;
            left: 15px !important;
            right: 15px !important;
          }
        }
        @media (min-width: 851px) {
          .mobile-dropdown-menu-container {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}

const linkStyle = (active: boolean): React.CSSProperties => ({
  textDecoration: 'none',
  color: active ? '#000' : '#aaa',
  fontSize: '0.92rem',
  fontWeight: 600,
  padding: '9px 20px',
  borderRadius: '30px',
  background: active ? '#fff' : 'transparent',
  transition: 'all 0.3s ease'
});

const mobileItemStyle = (active: boolean): React.CSSProperties => ({
  color: active ? '#22c55e' : '#fff',
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: 600,
  padding: '12px 16px',
  borderRadius: '12px',
  background: active ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255, 255, 255, 0.03)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
});

export default Navbar;