import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import News from './pages/News';
import Downloads from './pages/Downloads';
import Guide from './pages/Guide';
import Navbar from './components/Navbar';

function App() {
  return (
    <div style={{ paddingTop: '120px', paddingBottom: '50px' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/guide/:id" element={<Guide />} />
      </Routes>
    </div>
  );
}

export default App;