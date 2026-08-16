import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InstagramButton from './components/InstagramButton';
import Home from './pages/Home';
import Downloads from './pages/Downloads';
import News from './pages/News';
import About from './pages/About';
import Guide from './pages/Guide'; // <--- 1. Importamos la página de guías

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        
        <div style={{ flex: '1', paddingTop: '110px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/news" element={<News />} />
            <Route path="/about" element={<About />} />
            <Route path="/guide/:slug" element={<Guide />} /> {/* <--- 2. Agregamos la ruta dinámica */}
          </Routes>
        </div>

        <Footer />
        <InstagramButton />
      </div>
    </Router>
  );
}

export default App;