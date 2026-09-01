import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './AddProduct.css';

const AddProduct = ({ url, onProductAdded }) => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: '',
    description: '',
    category: 'BioChemistry',
    isActive: true
  });

  const onChangeHandler = (event) => {
    const { name, value, type, checked } = event.target;
    setData(prevData => ({ ...prevData, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('image', image);
    formData.append('isActive', data.isActive);

    try {
      const response = await axios.post(`${url}/api/product/add`, formData);
      if (response.data.success) {
        setData({ name: '', description: '', category: 'BioChemistry', isActive: true });
        setImage(null);
        toast.success(response.data.message);
        onProductAdded(); // Trigger callback to refresh product list
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error('Error adding product');
    }
  };

  return (
    <div className="add-product">
      <h2 className="add-product-header">Products</h2>
      <form onSubmit={handleSubmit} className="add-product-form">
        <div className="add-product-input">
          <label htmlFor="image">Upload Image</label>
          <input type="file" id="image" onChange={(e) => setImage(e.target.files[0])} required />
        </div>
        <div className="add-product-input">
          <label htmlFor="name">Product Name</label>
          <input type="text" id="name" name="name" value={data.name} onChange={onChangeHandler} placeholder="Type Here" required />
        </div>
        <div className="add-product-input">
          <label htmlFor="description">Product Interest</label>
          <textarea id="description" name="description" value={data.description} onChange={onChangeHandler} rows="2" placeholder="Write Content Here" required></textarea>
        </div>
        <div className="add-product-input">
          <label htmlFor="category">Departments</label>
          <select id="category" name="category" value={data.category} onChange={onChangeHandler} required>
            <option value="BioChemistry">BioChemistry</option>
            <option value="Hematology">Hematology</option>
            <option value="Immunology">Immunology</option>
            {/* Add other options here */}
          </select>
        </div>
        <div className="add-product-input">
          <label htmlFor="isActive">Is Active</label>
          <input type="checkbox" id="isActive" name="isActive" checked={data.isActive} onChange={onChangeHandler} />
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddProduct;
