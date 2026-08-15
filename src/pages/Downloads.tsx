import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';

function Downloads() {
  const programs = [
    { id: 'ps', name: 'Adobe Photoshop', logo: 'PS' },
    { id: 'pr', name: 'Adobe Premiere Pro', logo: 'PR' },
    { id: 'ae', name: 'Adobe After Effects', logo: 'AE' },
    { id: 'ai', name: 'Adobe Illustrator', logo: 'AI' },
    { id: 'office', name: 'Microsoft Office 365', logo: 'OFF' }
  ];

  return (
    <PageTransition>
      <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Catálogo de Software</h1>
        <p style={{ color: '#888', marginBottom: '30px' }}>Selecciona una herramienta para ver su guía de instalación o descargarla directamente.</p>
        
        <div style={{ display: 'grid', gap: '20px' }}>
          {programs.map(prog => (
            <motion.div 
              key={prog.id} 
              className="glass-panel" 
              whileHover={{ scale: 1.01 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 30px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ width: '60px', height: '60px', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '15px', fontWeight: 'bold', fontSize: '1.2rem', color: '#22c55e' }}>
                  {prog.logo}
                </div>
                <div>
                  <h3 style={{ margin: '0 0 5px 0', fontSize: '1.2rem' }}>{prog.name}</h3>
                  <span style={{ fontSize: '0.85rem', color: '#888' }}>Versión Estable 2026</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px' }}>
                <Link to={`/guide/${prog.id}`} className="btn-outline" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
                  Guía de descarga
                </Link>
                <button className="btn-neon" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
                  Descargar
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

export default Downloads;