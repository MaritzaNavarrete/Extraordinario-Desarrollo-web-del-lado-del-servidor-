import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const api = axios.create({ baseURL: 'http://localhost:3001' });

function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    api.get('/articulos').then(res => setItems(res.data));
  };

  const handleDelete = id => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      api.delete(`/articulos/${id}`).then(fetchItems);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Tiendita Doñia Cuca</h1>
        <Link to="/crear" className="btn-primary">+ Crear Producto</Link>
      </header>

      <div className="product-list">
        {items.length === 0 ? (
          <p className="no-products">No hay productos registrados.</p>
        ) : (
          items.map(item => (
            <div className="product-card" key={item.id}>
              <h3>{item.descripcion}</h3>
              <p>Precio: <strong>${parseFloat(item.precio).toFixed(2)}</strong></p>
              <p>Stock: <strong>{item.existencia}</strong></p>
              <div className="btn-group">
                <Link to={`/editar/${item.id}`} className="btn-edit">Editar</Link>
                <button className="btn-delete" onClick={() => handleDelete(item.id)}>Eliminar</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
