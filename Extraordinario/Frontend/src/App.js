import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import CrearProducto from './CrearProducto';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crear" element={<CrearProducto />} />
        <Route path="/editar/:id" element={<CrearProducto />} />
      </Routes>
    </Router>
  );
}

export default App;
