import { PageTransition } from '../components/PageTransition';

function News() {
  const newsList = [
    { id: 1, title: '¡Plataforma Actualizada a Versión 2026!', content: 'Hemos mejorado todos los servidores de descarga y optimizado el rendimiento general.', author: 'JBDS Team' },
    { id: 2, title: 'Nuevos Paquetes Disponibles', content: 'Ya se encuentran arriba las últimas versiones de la suite de Adobe y Microsoft Office.', author: 'JBDS Team' }
  ];

  return (
    <PageTransition>
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Noticias y Actualizaciones</h1>
        <div style={{ display: 'grid', gap: '20px' }}>
          {newsList.map(item => (
            <div key={item.id} className="glass-panel">
              <h3 style={{ marginTop: 0, fontSize: '1.4rem' }}>{item.title}</h3>
              <p style={{ color: '#ccc', lineHeight: '1.6' }}>{item.content}</p>
              <small style={{ color: '#22c55e', fontWeight: 600 }}>Publicado por: {item.author}</small>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

export default News;