import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';

function About() {
  const categories = [
    {
      title: 'Suite de Adobe (Diseño y Multimedia)',
      description: 'Herramientas estándar de la industria para la creación visual, edición de video, efectos especiales y diseño gráfico profesional.',
      items: [
        { id: 'ps', name: 'Adobe Photoshop', desc: 'Edición de imágenes, retoque fotográfico y creación de composiciones digitales avanzadas.' },
        { id: 'pr', name: 'Adobe Premiere Pro', desc: 'Edición de video profesional basado en línea de tiempo para cine y televisión.' },
        { id: 'ae', name: 'Adobe After Effects', desc: 'Creación de gráficos en movimiento (motion graphics) y efectos visuales avanzados.' },
        { id: 'ai', name: 'Adobe Illustrator', desc: 'Gráficos vectoriales ideales para logotipos, iconos e ilustraciones complejas.' },
        { id: 'audition', name: 'Adobe Audition', desc: 'Estación de trabajo para mezclar, restaurar y editar audio con calidad de estudio.' },
        { id: 'indesign', name: 'Adobe InDesign', desc: 'Maquetación y diseño de páginas para revistas, libros y publicaciones digitales.' }
      ]
    },
    {
      title: 'Microsoft Office (Productividad Ofimática)',
      description: 'El paquete de aplicaciones indispensable para la gestión de documentos, análisis de datos y presentaciones profesionales.',
      items: [
        { id: 'word', name: 'Microsoft Word', desc: 'Procesador de textos avanzado para la creación de informes y documentos académicos.' },
        { id: 'excel', name: 'Microsoft Excel', desc: 'Hoja de cálculo equipada con análisis de datos, tablas dinámicas y fórmulas complejas.' },
        { id: 'powerpoint', name: 'Microsoft PowerPoint', desc: 'Presentaciones visuales mediante diapositivas multimedia y animaciones dinámicas.' },
        { id: 'outlook', name: 'Microsoft Outlook', desc: 'Gestor de correo electrónico, calendario y contactos para la comunicación corporativa.' }
      ]
    },
    {
      title: 'Sistemas Operativos Windows',
      description: 'Plataformas de software base que gestionan el hardware y proporcionan estabilidad al entorno.',
      items: [
        { id: 'win10', name: 'Windows 10', desc: 'Sistema operativo robusto, seguro y con gran compatibilidad con hardware heredado.' },
        { id: 'win11', name: 'Windows 11', desc: 'Interfaz renovada, optimización avanzada para juegos y diseño minimalista moderno.' }
      ]
    }
  ];

  return (
    <PageTransition>
      <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Información de Software</h1>
        <p style={{ color: '#888', marginBottom: '40px' }}>
          Conoce en detalle las características de cada herramienta. Haz clic en cualquier programa para ver su guía completa de instalación.
        </p>

        <div style={{ display: 'grid', gap: '40px' }}>
          {categories.map((cat, index) => (
            <div key={index} className="glass-panel" style={{ padding: '35px' }}>
              <h2 style={{ color: '#22c55e', marginTop: 0, fontSize: '1.6rem', marginBottom: '10px' }}>
                {cat.title}
              </h2>
              <p style={{ color: '#bbb', marginBottom: '25px', fontSize: '1rem' }}>
                {cat.description}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                {cat.items.map((item, idx) => (
                  <Link 
                    key={idx} 
                    to={`/guide/${item.id}`}
                    style={{ 
                      textDecoration: 'none',
                      background: 'rgba(255, 255, 255, 0.02)', 
                      border: '1px solid rgba(255, 255, 255, 0.06)', 
                      borderRadius: '16px', 
                      padding: '20px',
                      display: 'block',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(34, 197, 94, 0.4)';
                      e.currentTarget.style.background = 'rgba(34, 197, 94, 0.03)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    }}
                  >
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', color: '#fff' }}>{item.name} →</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#999', lineHeight: '1.5' }}>{item.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

export default About;