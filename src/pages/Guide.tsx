import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Guide = () => {
  const { slug } = useParams();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px', color: '#fff' }}
    >
      <Link to="/downloads" style={{ color: '#22c55e', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        ← Volver a la tienda
      </Link>

      {/* Product Hero */}
      <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', textTransform: 'capitalize', marginBottom: '10px' }}>{slug?.replace('-', ' ')}</h1>
        <p style={{ color: '#aaa', maxWidth: '600px' }}>Guía técnica oficial proporcionada por JBDS para una instalación limpia y segura.</p>
        <button style={{ marginTop: '20px', padding: '12px 30px', borderRadius: '8px', background: '#22c55e', color: '#000', border: 'none', fontWeight: 'bold' }}>
          Instalar ahora
        </button>
      </div>

      {/* Procedimientos */}
      <h2 style={{ marginBottom: '20px' }}>Pasos de Instalación</h2>
      {[1, 2, 3].map((step) => (
        <motion.div 
          key={step}
          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: step * 0.1 }}
          style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '12px', marginBottom: '15px', border: '1px solid rgba(255, 255, 255, 0.05)' }}
        >
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>0{step}. </span>
          Descripción técnica detallada del paso de configuración número {step}.
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Guide;