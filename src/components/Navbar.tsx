import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function Navbar() {
  const location = useLocation();

  const links = [
    { path: '/', name: 'Inicio' },
    { path: '/news', name: 'Noticias' },
    { path: '/downloads', name: 'Software' }
  ];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }}
      style={{
        position: 'fixed',
        top: '25px',
        left: '20px',
        right: '20px',
        maxWidth: '900px',
        margin: '0 auto',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 35px',
        background: 'rgba(10, 10, 10, 0.6)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        border: '1px solid rgba(34, 197, 94, 0.2)',
        borderRadius: '50px',
        boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)'
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        <img 
          src="/logo.png" 
          alt="JBDS Pro Services" 
          style={{ height: '38px', objectFit: 'contain' }} 
        />
      </Link>
      
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        {links.map((link) => (
          <Link 
            key={link.path} 
            to={link.path} 
            style={{ 
              textDecoration: 'none', 
              color: location.pathname === link.path ? '#22c55e' : '#aaa',
              fontSize: '0.95rem',
              fontWeight: 600,
              transition: 'color 0.3s'
            }}
          >
            {link.name}
          </Link>
        ))}
      </div>
      
      <Link to="/downloads" className="btn-neon" style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
        Obtener Acceso
      </Link>
    </motion.nav>
  );
}

export default Navbar;