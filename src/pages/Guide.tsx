import { useParams, Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';

function Guide() {
  const { id } = useParams();

  const guides: any = {
    ps: { name: 'Adobe Photoshop', steps: ['1. Descargar el instalador oficial desde el botón de descarga', '2. Desactivar temporalmente el antivirus o Windows Defender', '3. Ejecutar el archivo de instalación como administrador', '4. Seguir las instrucciones del asistente y disfrutar'] },
    pr: { name: 'Adobe Premiere Pro', steps: ['1. Descargar el paquete comprimido del software', '2. Extraer los archivos utilizando WinRAR o 7-Zip', '3. Ejecutar el script o instalador principal', '4. Completar la configuración inicial'] },
    ae: { name: 'Adobe After Effects', steps: ['1. Obtener los archivos de instalación de la plataforma', '2. Ejecutar el instalador con permisos de administrador', '3. Aplicar los componentes requeridos', '4. Reiniciar el equipo si es necesario'] },
    ai: { name: 'Adobe Illustrator', steps: ['1. Descargar el paquete completo', '2. Montar o descomprimir el instalador', '3. Ejecutar el archivo setup.exe', '4. Finalizar la instalación'] },
    office: { name: 'Microsoft Office 365', steps: ['1. Descargar la imagen ISO oficial', '2. Montar la imagen en el sistema operativo', '3. Ejecutar el instalador de Office', '4. Validar la activación del producto'] }
  };

  const program = guides[id || ''];

  if (!program) return (
    <div style={{ textAlign: 'center', padding: '100px' }}>
      <h1>Programa no encontrado.</h1>
      <Link to="/downloads" className="btn-neon" style={{ marginTop: '20px' }}>Volver a Software</Link>
    </div>
  );

  return (
    <PageTransition>
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <Link to="/downloads" style={{ color: '#888', textDecoration: 'none', fontWeight: 600 }}>← Volver al catálogo</Link>
        <div className="glass-panel" style={{ marginTop: '20px', padding: '40px' }}>
          <h1 style={{ marginTop: 0, color: '#22c55e' }}>{program.name}</h1>
          <p style={{ color: '#aaa', marginBottom: '30px' }}>Sigue detalladamente los siguientes pasos para una instalación limpia y exitosa:</p>
          <ol style={{ lineHeight: '2.5', fontSize: '1.1rem', color: '#ddd', paddingLeft: '20px' }}>
            {program.steps.map((step: string, index: number) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </PageTransition>
  );
}

export default Guide;