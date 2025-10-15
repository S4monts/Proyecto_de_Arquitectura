import React, { useState } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';

const AddProduct = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const history = useHistory();

  const saveProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/products', { title, price });
      history.push('/');
    } catch (error) {
      console.error('Error creando producto:', error);
      alert('Ocurrió un error al crear el producto.');
    }
  };

  return (
    <div>
      <form onSubmit={saveProduct}>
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

        <button className="button is-primary">Save</button>
      </form>
    </div>
  );
};

export default AddProduct;
