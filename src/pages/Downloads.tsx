import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const storeSections = {
  featuredMain: {
    slug: 'microsoft-office',
    title: 'Microsoft 365 ProPlus',
    description: 'La suite de productividad más completa para potenciar tu día a día con herramientas profesionales.',
    badge: 'Esencial',
    icon: '/microsoft/m365.png',
    image: '/fondos/m365f.png'
  },
  featuredSide: [
    {
      slug: 'adobe-master-collection',
      title: 'Adobe Master Collection 2026',
      description: 'Accede al poder creativo total.',
      badge: 'Colección Completa',
      icon: '/iconsadobe/ado.png',
      image: '/fondos/adobesuitef.png'
    },
    {
      slug: 'windows-11',
      title: 'Windows 11 Pro',
      description: 'Diseño moderno y rendimiento optimizado.',
      badge: 'Moderno',
      icon: '/microsoft/w11.png',
      image: '/fondos/w11f.png'
    }
  ],
  windowsApps: [
    { slug: 'windows-11', title: 'Windows 11 Pro', category: 'Sistema Operativo', badge: 'Última Versión', subtitle: 'Microsoft • Rendimiento y Seguridad', icon: '/microsoft/w11.png', image: '/fondos/w11f.png' },
    { slug: 'windows-10', title: 'Windows 10 Pro', category: 'Sistema Operativo', badge: 'Estable', subtitle: 'Microsoft • Clásico y Confiable', icon: '/microsoft/w10.png', image: '/fondos/w10j.png' }
  ],
  chromeApps: [
    { slug: 'chrome-os-flex', title: 'ChromeOS Flex', category: 'Sistema Cloud', badge: 'Optimizado', subtitle: 'Google • Rapidez y Nube', icon: '/iconsadobe/xd.png', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80' },
    { slug: 'google-app', title: 'Google Apps Suite', category: 'Productividad', badge: 'Nube', subtitle: 'Google • Herramientas Web', icon: '/iconsadobe/xd.png', image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=600&q=80' }
  ],
  adobeApps: [
    { slug: 'adobe-photoshop', title: 'Adobe Photoshop', category: 'Diseño y Edición Profesional', badge: 'Disponible ahora', subtitle: 'Adobe • Edición de Imagen', icon: '/iconsadobe/ps.png' },
    { slug: 'adobe-illustrator', title: 'Adobe Illustrator', category: 'Gráficos Vectoriales', badge: 'Disponible ahora', subtitle: 'Adobe • Ilustración', icon: '/iconsadobe/ai.png' },
    { slug: 'adobe-premiere-pro', title: 'Adobe Premiere Pro', category: 'Edición de Video Avanzada', badge: 'Disponible ahora', subtitle: 'Adobe • Producción de Video', icon: '/iconsadobe/pr.png' },
    { slug: 'adobe-after-effects', title: 'Adobe After Effects', category: 'Efectos Visuales y Motion', badge: 'Disponible ahora', subtitle: 'Adobe • Animación y VFX', icon: '/iconsadobe/ae.png' },
    { slug: 'adobe-indesign', title: 'Adobe InDesign', category: 'Diseño Editorial y Publicaciones', badge: 'Disponible ahora', subtitle: 'Adobe • Maquetación', icon: '/iconsadobe/id.png' },
    { slug: 'adobe-lightroom', title: 'Adobe Lightroom', category: 'Revelado y Fotografía Digital', badge: 'Disponible ahora', subtitle: 'Adobe • Fotografía', icon: '/iconsadobe/lr.png' },
    { slug: 'adobe-animate', title: 'Adobe Animate', category: 'Animación Multimedia', badge: 'Disponible ahora', subtitle: 'Adobe • Animación 2D', icon: '/iconsadobe/an.png' },
    { slug: 'adobe-xd', title: 'Adobe XD', category: 'Prototipado UI/UX', badge: 'Disponible ahora', subtitle: 'Adobe • Diseño de Interfaces', icon: '/iconsadobe/xd.png' }
  ]
};

const Downloads = () => {
  const main = storeSections.featuredMain;
  const { search } = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const category = params.get('cat');

    if (category) {
      let targetId = '';
      if (category === 'adobe') targetId = 'section-adobe';
      if (category === 'office') targetId = 'section-office';
      if (category === 'windows') targetId = 'section-windows';
      if (category === 'otros') targetId = 'section-otros';

      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 150);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [search]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: '0.4', ease: 'easeOut' }}
      style={{ maxWidth: '1300px', margin: '0 auto', padding: '100px 16px 40px 16px', color: '#fff', fontFamily: 'system-ui', boxSizing: 'border-box' }}
    >
      
      {/* Sección de Encabezado / Bienvenida Profesional Rediseñada */}
      <div style={{ textAlign: 'center', marginBottom: '50px', position: 'relative' }}>
        
        {/* Resplandor de fondo sutil para la cabecera */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '350px',
          height: '140px',
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: -1,
          pointerEvents: 'none'
        }} />

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Insignia con indicador de estado en vivo */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span style={{
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              color: '#22c55e',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              padding: '6px 16px',
              borderRadius: '30px',
              fontSize: '0.76rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1.2px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backdropFilter: 'blur(10px)'
            }}>
              <span style={{
                width: '7px',
                height: '7px',
                backgroundColor: '#22c55e',
                borderRadius: '50%',
                boxShadow: '0 0 8px #22c55e',
                display: 'inline-block'
              }} />
              Software Verificado & Seguro 2026
            </span>
          </div>

          {/* Título Principal con tipografía de alto impacto */}
          <h1 style={{ 
            fontSize: 'clamp(2.2rem, 5vw, 3rem)', 
            fontWeight: '900', 
            margin: '0 0 12px 0', 
            letterSpacing: '-1.5px',
            lineHeight: '1.1'
          }}>
            Centro de Descargas <span style={{ 
              background: 'linear-gradient(135deg, #22c55e 0%, #4ade80 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>JBDS</span>
          </h1>

          {/* Subtítulo descriptivo mejorado */}
          <p style={{ 
            color: '#9ca3af', 
            fontSize: 'clamp(0.95rem, 2vw, 1.05rem)', 
            maxWidth: '620px', 
            margin: '0 auto', 
            lineHeight: '1.5',
            fontWeight: '400'
          }}>
            Explora nuestra selección exclusiva de suites profesionales, sistemas operativos y herramientas optimizadas para llevar tu productividad al siguiente nivel.
          </p>
        </motion.div>
      </div>

      {/* Sección Microsoft Office / Principal */}
      <div id="section-office" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '24px', 
        marginBottom: '50px', 
        scrollMarginTop: '110px' 
      }}>
        
        {/* Tarjeta Hero Principal */}
        <motion.div 
          whileHover={{ 
            y: -6,
            scale: 1.015,
            borderWidth: '3px',
            borderColor: 'rgba(34, 197, 94, 0.9)', 
            boxShadow: '0 12px 40px rgba(34, 197, 94, 0.3), inset 0 0 20px rgba(34, 197, 94, 0.1)' 
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ ...cardStyle, minHeight: '400px', borderRadius: '26px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '24px' }}
        >
          <div style={{
            position: 'absolute',
            inset: '-3px',
            borderRadius: 'inherit',
            overflow: 'hidden',
            zIndex: 0,
            backgroundImage: `linear-gradient(to top, #101010 0%, rgba(16, 16, 16, 0.65) 25%, rgba(16, 16, 16, 0.2) 55%, transparent 100%), url('${main.image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />

          <span style={{ ...badgeStyle, zIndex: 2 }}>{main.badge}</span>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
              <div style={{ ...iconBoxStyle, width: '50px', height: '50px', borderRadius: '14px', flexShrink: 0 }}>
                <img src={main.icon} alt={main.title} style={{ width: '30px', height: '30px', objectFit: 'contain' }} />
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', margin: '0', letterSpacing: '-0.5px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{main.title}</h2>
            </div>
            <p style={{ color: '#d1d5db', fontSize: '1rem', marginBottom: '20px', lineHeight: '1.4', textShadow: '0 1px 5px rgba(0,0,0,0.5)' }}>{main.description}</p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ width: 'fit-content' }}>
              <Link to={`/guide/${main.slug}`} style={primaryButtonStyle}>Ver Detalles</Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Tarjetas Secundarias Apiladas */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {storeSections.featuredSide.map((item) => (
            <motion.div 
              key={item.slug}
              whileHover={{ 
                y: -6,
                scale: 1.015,
                borderWidth: '3px',
                borderColor: 'rgba(34, 197, 94, 0.9)', 
                boxShadow: '0 12px 40px rgba(34, 197, 94, 0.3), inset 0 0 20px rgba(34, 197, 94, 0.1)' 
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ ...cardStyle, minHeight: '190px', borderRadius: '22px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '18px 20px' }}
            >
              <div style={{
                position: 'absolute',
                inset: '-3px',
                borderRadius: 'inherit',
                overflow: 'hidden',
                zIndex: 0,
                backgroundImage: `linear-gradient(to top, #101010 0%, rgba(16, 16, 16, 0.65) 25%, rgba(16, 16, 16, 0.2) 55%, transparent 100%), url('${item.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }} />

              <div style={{ display: 'flex', justifyContent: 'flex-end', position: 'relative', zIndex: 1 }}>
                <span style={{ ...badgeStyle, position: 'static', padding: '3px 10px', fontSize: '0.68rem' }}>{item.badge}</span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: '1 1 200px' }}>
                  <div style={{ ...iconBoxStyle, width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0 }}>
                    <img src={item.icon} alt={item.title} style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.05rem', margin: '0 0 2px 0', color: '#fff', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{item.title}</h3>
                    <p style={{ color: '#9ca3af', fontSize: '0.78rem', margin: '0' }}>{item.description}</p>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to={`/guide/${item.slug}`} style={{ ...getButtonStyle, padding: '8px 16px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>Ver</Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Windows */}
      <div id="section-windows" style={{ scrollMarginTop: '110px', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '25px' }}>Windows</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '22px' }}>
          {storeSections.windowsApps.map((app, index) => (
            <CuratedEventCard key={app.slug} app={app} index={index} tag="SISTEMA OPERATIVO" />
          ))}
        </div>
      </div>

      {/* Chrome & Google */}
      <div id="section-otros" style={{ scrollMarginTop: '110px', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '25px' }}>Chrome & Google</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '22px' }}>
          {storeSections.chromeApps.map((app, index) => (
            <CuratedEventCard key={app.slug} app={app} index={index} tag="CLOUD Y NAVEGACIÓN" />
          ))}
        </div>
      </div>

      {/* Suite de Adobe */}
      <div id="section-adobe" style={{ scrollMarginTop: '110px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '25px' }}>Suite de Adobe</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '22px' }}>
          {storeSections.adobeApps.map((app, index) => (
            <AdobeLogoCard key={app.slug} app={app} index={index} tag="CREATIVIDAD PROFESIONAL" />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const CuratedEventCard = ({ app, index, tag }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: '0.4', delay: index * 0.05 }}
    whileHover={{ 
      y: -6,
      scale: 1.015,
      borderWidth: '3px',
      borderColor: 'rgba(34, 197, 94, 0.9)', 
      boxShadow: '0 12px 40px rgba(34, 197, 94, 0.3), inset 0 0 20px rgba(34, 197, 94, 0.1)' 
    }}
    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    style={{ ...cardStyle, height: '360px', borderRadius: '24px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px' }}
  >
    <div style={{
      position: 'absolute',
      inset: '-3px',
      borderRadius: 'inherit',
      overflow: 'hidden',
      zIndex: 0,
      backgroundImage: `linear-gradient(to top, #101010 0%, rgba(16, 16, 16, 0.65) 25%, rgba(16, 16, 16, 0.2) 55%, transparent 100%), url('${app.image}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }} />

    <div style={{ position: 'relative', zIndex: 1 }}>
      <span style={{
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '8px',
        fontSize: '0.72rem',
        fontWeight: '600',
        border: '1px solid rgba(255,255,255,0.2)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        ⭐ {app.badge}
      </span>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative', zIndex: 1 }}>
      <div>
        <span style={{ fontSize: '0.72rem', color: '#d1d5db', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>{tag}</span>
        <h3 style={{ fontSize: '1.45rem', margin: '3px 0 0 0', color: '#fff', fontWeight: '800', lineHeight: '1.2', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>{app.title}</h3>
      </div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link to={`/guide/${app.slug}`} style={{
          backgroundColor: 'rgba(25, 25, 25, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '16px',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          textDecoration: 'none',
          transition: 'background 0.2s'
        }}>
          <div style={{ ...iconBoxStyle, width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0 }}>
            <img src={app.icon} alt={app.title} style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
          </div>
          <div style={{ minWidth: 0, flexGrow: 1 }}>
            <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{app.title}</div>
            <div style={{ fontSize: '0.72rem', color: '#9ca3af', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{app.subtitle}</div>
          </div>
        </Link>
      </motion.div>
    </div>
  </motion.div>
);

const AdobeLogoCard = ({ app, index, tag }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: '0.4', delay: index * 0.05 }}
    whileHover={{ 
      y: -6,
      scale: 1.015,
      borderWidth: '3px',
      borderColor: 'rgba(34, 197, 94, 0.9)', 
      boxShadow: '0 12px 40px rgba(34, 197, 94, 0.3), inset 0 0 20px rgba(34, 197, 94, 0.1)' 
    }}
    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    style={{ ...cardStyle, height: '240px', borderRadius: '24px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px' }}
  >
    <div>
      <span style={{
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '8px',
        fontSize: '0.72rem',
        fontWeight: '600',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        ⭐ {app.badge}
      </span>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ ...iconBoxStyle, width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
          <img src={app.icon} alt={app.title} style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: '0.70rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700' }}>{tag}</span>
          <h3 style={{ fontSize: '1.2rem', margin: '2px 0 0 0', color: '#fff', fontWeight: '800', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{app.title}</h3>
        </div>
      </div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link to={`/guide/${app.slug}`} style={{
          backgroundColor: 'rgba(25, 25, 25, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '14px',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          textDecoration: 'none'
        }}>
          <span style={{ fontSize: '0.82rem', color: '#d1d5db', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginRight: '8px' }}>{app.subtitle}</span>
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#22c55e', whiteSpace: 'nowrap' }}>Ver →</span>
        </Link>
      </motion.div>
    </div>
  </motion.div>
);

const cardStyle: React.CSSProperties = { 
  backgroundColor: '#101010', 
  border: '1px solid rgba(255, 255, 255, 0.1)', 
  overflow: 'hidden', 
  transform: 'translateZ(0)',
  backfaceVisibility: 'hidden',
  boxSizing: 'border-box'
};

const badgeStyle: React.CSSProperties = { position: 'absolute', top: '22px', right: '22px', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', color: '#fff', padding: '5px 12px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '600', border: '1px solid rgba(255,255,255,0.1)', zIndex: 2 };
const iconBoxStyle: React.CSSProperties = { backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.15)' };
const getButtonStyle: React.CSSProperties = { backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#22c55e', border: '1px solid rgba(34, 197, 94, 0.4)', borderRadius: '12px', fontWeight: '700', textDecoration: 'none', display: 'inline-block', transition: 'all 0.2s' };
const primaryButtonStyle: React.CSSProperties = { backgroundColor: '#22c55e', color: '#000', padding: '14px 28px', borderRadius: '12px', fontWeight: '800', width: 'fit-content', textDecoration: 'none', display: 'inline-block' };

export default Downloads;