import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const guidesData: Record<string, any> = {
  'microsoft-office': {
    title: 'Microsoft 365 ProPlus',
    publisher: 'Microsoft Corporation',
    category: 'Productividad',
    rating: '4.8',
    reviews: '2.4K',
    description: 'La suite de productividad más completa para potenciar tu día a día con herramientas profesionales como Word, Excel, PowerPoint y mucho más.',
    badge: 'Esencial',
    icon: '/microsoft/m365.png',
    headerImage: '/fondos/m365f.png',
    downloadLink: '#',
    requirements: 'Windows 10 o 11 (64 bits), 4GB RAM mínimo, 4GB de espacio disponible.'
  },
  'windows-11': {
    title: 'Windows 11 Pro',
    publisher: 'Microsoft Corporation',
    category: 'Sistema Operativo',
    rating: '4.9',
    reviews: '5.1K',
    description: 'Diseño moderno, rendimiento optimizado, nuevas herramientas de productividad y seguridad de nivel empresarial integrada.',
    badge: 'Moderno',
    icon: '/microsoft/w11.png',
    headerImage: '/fondos/w11f.png',
    downloadLink: '#',
    requirements: 'Procesador de 1 GHz o más rápido con 2 o más núcleos (64 bits), 8GB RAM, TPM 2.0.'
  },
  'windows-10': {
    title: 'Windows 10 Pro',
    publisher: 'Microsoft Corporation',
    category: 'Sistema Operativo',
    rating: '4.7',
    reviews: '8.3K',
    description: 'Un sistema operativo clásico, sumamente estable y compatible con una enorme variedad de hardware y software antiguo y moderno.',
    badge: 'Estable',
    icon: '/microsoft/w10.png',
    headerImage: '/fondos/w10j.png',
    downloadLink: '#',
    requirements: 'Procesador de 1 GHz, 2GB de RAM (64 bits), 20GB de espacio en disco.'
  },
  'chrome-os-flex': {
    title: 'ChromeOS Flex',
    publisher: 'Google',
    category: 'Sistema Cloud',
    rating: '4.6',
    reviews: '950',
    description: 'Convierte tus equipos antiguos en dispositivos rápidos, seguros y fáciles de administrar basados en la nube con ChromeOS Flex.',
    badge: 'Optimizado',
    icon: '/iconsadobe/xd.png',
    headerImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Arquitectura Intel o AMD x86-64, 4GB de RAM, 16GB de almacenamiento.'
  },
  'google-app': {
    title: 'Google Apps Suite',
    publisher: 'Google',
    category: 'Productividad Web',
    rating: '4.8',
    reviews: '3.1K',
    description: 'Conjunto completo de herramientas ofimáticas en la nube para trabajo colaborativo en tiempo real, hojas de cálculo y presentaciones.',
    badge: 'Nube',
    icon: '/iconsadobe/xd.png',
    headerImage: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Navegador web moderno (Google Chrome recomendado) y conexión a internet.'
  },
  'adobe-master-collection': {
    title: 'Adobe Master Collection 2026',
    publisher: 'Adobe Inc.',
    category: 'Colección Creativa',
    rating: '5.0',
    reviews: '1.8K',
    description: 'Accede al poder creativo total con la colección completa de aplicaciones de Adobe para edición de video, fotografía, diseño y vectores.',
    badge: 'Colección Completa',
    icon: '/iconsadobe/ado.png',
    headerImage: '/fondos/adobesuitef.png',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 16GB RAM recomendados, Tarjeta gráfica dedicada con 4GB VRAM.'
  },
  'adobe-photoshop': {
    title: 'Adobe Photoshop',
    publisher: 'Adobe Inc.',
    category: 'Edición de Imagen',
    rating: '4.9',
    reviews: '4.2K',
    description: 'El estándar de la industria para la edición de imágenes, diseño gráfico, retoque fotográfico y creación de composiciones digitales avanzadas.',
    badge: 'Profesional',
    icon: '/iconsadobe/ps.png',
    headerImage: 'https://images.unsplash.com/photo-1542744094-3a31246264d0?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10 (64-bit) versión 22H2 o posterior, 8GB de RAM, 4GB de espacio en disco.'
  },
  'adobe-illustrator': {
    title: 'Adobe Illustrator',
    publisher: 'Adobe Inc.',
    category: 'Gráficos Vectoriales',
    rating: '4.8',
    reviews: '2.9K',
    description: 'Crea logotipos, iconos, ilustraciones, tipografías y complejos gráficos vectoriales con precisión milimétrica para cualquier soporte.',
    badge: 'Diseño Vectorial',
    icon: '/iconsadobe/ai.png',
    headerImage: 'https://images.unsplash.com/photo-1626544827763-d516dce335e2?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 8GB de RAM, pantalla con resolución 1080p.'
  },
  'adobe-premiere-pro': {
    title: 'Adobe Premiere Pro',
    publisher: 'Adobe Inc.',
    category: 'Edición de Video',
    rating: '4.7',
    reviews: '3.5K',
    description: 'Software líder de producción y edición de video profesional para cine, televisión y web con herramientas avanzadas impulsadas por IA.',
    badge: 'Video Avanzado',
    icon: '/iconsadobe/pr.png',
    headerImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 16GB de RAM para medios HD (32GB para 4K), GPU con 2GB VRAM.'
  },
  'adobe-after-effects': {
    title: 'Adobe After Effects',
    publisher: 'Adobe Inc.',
    category: 'Efectos Visuales y Motion',
    rating: '4.9',
    reviews: '2.1K',
    description: 'Crea gráficos en movimiento cinematográficos, animaciones impactantes y efectos visuales avanzados para tus proyectos audiovisuales.',
    badge: 'VFX & Motion',
    icon: '/iconsadobe/ae.png',
    headerImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 16GB de RAM (se recomiendan 32GB), 15GB de espacio libre.'
  },
  'adobe-indesign': {
    title: 'Adobe InDesign',
    publisher: 'Adobe Inc.',
    category: 'Diseño Editorial',
    rating: '4.6',
    reviews: '1.2K',
    description: 'Maquetación y diseño de páginas de nivel profesional para publicaciones digitales e impresas, revistas, libros y folletos.',
    badge: 'Editorial',
    icon: '/iconsadobe/id.png',
    headerImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 4GB de RAM (16GB recomendados), 3.6GB de espacio libre.'
  },
  'adobe-lightroom': {
    title: 'Adobe Lightroom',
    publisher: 'Adobe Inc.',
    category: 'Fotografía Digital',
    rating: '4.8',
    reviews: '1.9K',
    description: 'Edita, organiza, almacena y comparte tus fotografías digitales desde cualquier lugar con potentes controles de luz y color.',
    badge: 'Fotografía',
    icon: '/iconsadobe/lr.png',
    headerImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 8GB de RAM, GPU con soporte DirectX 12.'
  },
  'adobe-animate': {
    title: 'Adobe Animate',
    publisher: 'Adobe Inc.',
    category: 'Animación 2D',
    rating: '4.5',
    reviews: '890',
    description: 'Diseña animaciones interactivas para juegos, series de televisión y la web con herramientas vectoriales robustas.',
    badge: 'Animación',
    icon: '/iconsadobe/an.png',
    headerImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10/11 (64-bit), 8GB de RAM, 4GB de espacio disponible.'
  },
  'adobe-xd': {
    title: 'Adobe XD',
    publisher: 'Adobe Inc.',
    category: 'UI/UX Prototipado',
    rating: '4.7',
    reviews: '1.5K',
    description: 'Diseña, prototipa y comparte experiencias de usuario interactivas para sitios web y aplicaciones móviles de forma rápida y fluida.',
    badge: 'UI/UX',
    icon: '/iconsadobe/xd.png',
    headerImage: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80',
    downloadLink: '#',
    requirements: 'Windows 10 (64-bit) actualización 1903 o posterior, 4GB de RAM.'
  }
};

const Guide = () => {
  const { slug } = useParams<{ slug: string }>();
  // Si el slug no existe en la base de datos, carga office por defecto
  const guide = slug && guidesData[slug] ? guidesData[slug] : guidesData['microsoft-office'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.4 }}
      style={{ minHeight: '100vh', backgroundColor: '#0b0b0b', color: '#fff', fontFamily: 'system-ui, sans-serif', paddingBottom: '60px' }}
    >
      {/* HEADER ESTILO WINDOWS STORE CON FONDO DIFUMINADO */}
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('${guide.headerImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(40px) brightness(0.35)',
          transform: 'scale(1.1)',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(11,11,11,0.4) 0%, rgba(11,11,11,0.85) 75%, #0b0b0b 100%)',
          zIndex: 1
        }} />

        <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '100px 24px 40px 24px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
            
            <div style={{
              width: '110px',
              height: '110px',
              borderRadius: '24px',
              backgroundColor: 'rgba(25, 25, 25, 0.7)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              flexShrink: 0
            }}>
              <img src={guide.icon} alt={guide.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            </div>

            <div style={{ flex: '1 1 300px', minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: '600', textTransform: 'uppercase' }}>{guide.publisher}</span>
                <span style={{ backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#22c55e', border: '1px solid rgba(34, 197, 94, 0.3)', padding: '2px 8px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: '700' }}>{guide.badge}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: '800', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>{guide.title}</h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.85rem', color: '#d1d5db', marginBottom: '20px', flexWrap: 'wrap' }}>
                <span>⭐ {guide.rating} ({guide.reviews} valoraciones)</span>
                <span>•</span>
                <span>{guide.category}</span>
              </div>

              <p style={{ color: '#d1d5db', fontSize: '0.95rem', maxWidth: '700px', lineHeight: '1.5', margin: '0 0 24px 0' }}>
                {guide.description}
              </p>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <motion.a 
                  whileHover={{ scale: 1.02, backgroundColor: '#16a34a' }}
                  whileTap={{ scale: 0.98 }}
                  href={guide.downloadLink} 
                  style={{
                    backgroundColor: '#22c55e',
                    color: '#000',
                    padding: '12px 32px',
                    borderRadius: '12px',
                    fontWeight: '800',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    boxShadow: '0 4px 20px rgba(34, 197, 94, 0.4)'
                  }}
                >
                  Instalar / Descargar
                </motion.a>

                <motion.button 
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#fff',
                    padding: '12px 18px',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)'
                  }}
                  onClick={() => alert('Enlace copiado al portapapeles')}
                >
                  🔗 Compartir
                </motion.button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* CUERPO PRINCIPAL */}
      <div style={{ maxWidth: '1300px', margin: '40px auto 0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
        
        {/* Columna Izquierda: Requisitos y Detalles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', minWidth: 0 }}>
          <div style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', color: '#fff' }}>Requisitos del sistema</h3>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
              {guide.requirements}
            </p>
          </div>
        </div>

        {/* Columna Derecha: Panel "Descubrir más" */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>Descubrir más</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <SidebarAppCard 
              slug="windows-11"
              title="Windows 11 Pro"
              category="Sistema Operativo"
              icon="/microsoft/w11.png"
            />
            <SidebarAppCard 
              slug="adobe-master-collection"
              title="Adobe Master Collection"
              category="Colección Creativa"
              icon="/iconsadobe/ado.png"
            />
            <SidebarAppCard 
              slug="adobe-photoshop"
              title="Adobe Photoshop"
              category="Edición de Imagen"
              icon="/iconsadobe/ps.png"
            />
          </div>
        </div>

      </div>
    </motion.div>
  );
};

const SidebarAppCard = ({ slug, title, category, icon }: any) => (
  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
    <Link to={`/guide/${slug}`} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      backgroundColor: '#141414',
      border: '1px solid rgba(255,255,255,0.08)',
      padding: '14px',
      borderRadius: '16px',
      textDecoration: 'none',
      transition: 'border-color 0.2s'
    }}>
      <div style={{
        width: '46px',
        height: '46px',
        borderRadius: '12px',
        backgroundColor: 'rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <img src={icon} alt={title} style={{ width: '26px', height: '26px', objectFit: 'contain' }} />
      </div>
      <div style={{ flexGrow: 1, minWidth: 0 }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff', margin: '0 0 2px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</h4>
        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{category}</span>
      </div>
      <span style={{ backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#22c55e', padding: '6px 12px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '700', whiteSpace: 'nowrap' }}>
        Ver
      </span>
    </Link>
  </motion.div>
);

export default Guide;