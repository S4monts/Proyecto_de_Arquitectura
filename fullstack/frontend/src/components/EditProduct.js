import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useHistory, useParams } from 'react-router-dom';

const EditProduct = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const history = useHistory();
  const { id } = useParams();

  useEffect(() => {
    // Mover la función aquí evita la advertencia de dependencias
    const getProductById = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/products/${id}`);
        setTitle(response.data.title);
        setPrice(response.data.price);
      } catch (error) {
        console.error('Error al obtener producto:', error);
        alert('No se pudo obtener el producto.');
      }
    };

    getProductById();
  }, [id]); // id es la única dependencia necesaria

  const updateProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:5000/products/${id}`, { title, price });
      history.push('/');
    } catch (error) {
      console.error('Error actualizando producto:', error);
      alert('Ocurrió un error al actualizar el producto.');
    }
  };

  return (
    <div>
      <form onSubmit={updateProduct}>
        <div className="field">
          <label className="label">Title</label>
          <input
            className="input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label className="label">Price</label>
          <input
            className="input"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <button className="button is-primary">Update</button>
      </form>
    </div>
  );
};

export default EditProduct;
