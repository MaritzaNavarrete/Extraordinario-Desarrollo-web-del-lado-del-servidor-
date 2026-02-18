
  import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './CrearProducto.css';

  const api = axios.create({ baseURL: 'http://localhost:3001' });

  function CrearProducto() {
    const [form, setForm] = useState({ descripcion: '', precio: '', existencia: '' });
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
      if (id) {
        api.get(`/articulos/${id}`).then(res => {
          setForm({
            descripcion: res.data.descripcion,
            precio: res.data.precio,
            existencia: res.data.existencia
          });
        });
      }
    }, [id]);

    const handleChange = e => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
      e.preventDefault();
      const data = {
        descripcion: form.descripcion,
        precio: parseFloat(form.precio),
        existencia: parseInt(form.existencia, 10)
      };

      const request = id
        ? api.put(`/articulos/${id}`, data)
        : api.post('/articulos', data);

      request.then(() => navigate('/'));
    };

    return (
      <div className="crear-container">
        <div className="crear-form-wrapper">
          <h2>{id ? 'Editar Producto' : 'Crear Producto'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              name="descripcion"
              placeholder="Descripción"
              value={form.descripcion}
              onChange={handleChange}
              required
            />
            <input
              name="precio"
              type="number"
              placeholder="Precio"
              value={form.precio}
              onChange={handleChange}
              required
            />
            <input
              name="existencia"
              type="number"
              placeholder="Existencia"
              value={form.existencia}
              onChange={handleChange}
              required
            />
            <div className="botones">
              <button type="submit">{id ? 'Actualizar' : 'Guardar'}</button>
              <button type="button" className="cancelar" onClick={() => navigate('/')}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  export default CrearProducto;
