import React, { useState, useEffect } from 'react';
import './CompleteList.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const CompleteList = ({ url }) => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${url}/api/product/complete`);
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        toast.error("Error fetching products");
      }
    } catch (error) {
      toast.error("Error fetching products");
    }
  };

  const toggleProduct = async (productId) => {
    try {
      const response = await axios.put(`${url}/api/product/toggle`, { id: productId });
      if (response.data.success) {
        await fetchProducts();
        toast.success(response.data.message);
      } else {
        toast.error("Error toggling product");
      }
    } catch (error) {
      toast.error("Error toggling product");
    }
  };

  const editProduct = async (product) => {
    try {
      const formData = new FormData();
      formData.append('id', product._id);
      formData.append('name', product.name);
      formData.append('description', product.description);
      formData.append('category', product.category);
      if (product.image instanceof File) {
        formData.append('image', product.image);
      }

      const response = await axios.put(`${url}/api/product/edit`, formData);
      if (response.data.success) {
        await fetchProducts();
        toast.success(response.data.message);
      } else {
        toast.error("Error editing product");
      }
      setEditingProduct(null); // Exit editing mode
    } catch (error) {
      toast.error("Error editing product");
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct({ ...editingProduct, [name]: value });
  };

  const handleImageChange = (e) => {
    setEditingProduct({ ...editingProduct, image: e.target.files[0] });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className='complete-list'>
      <h2>Complete Product List</h2>
      <div className="list-table-format title">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Description</b>
        <b>Status</b>
        <b>Actions</b>
      </div>
      {products.map((item, index) => (
        <div key={index} className='list-table-format'>
          {editingProduct && editingProduct._id === item._id ? (
            <>
              <input type="file" onChange={handleImageChange} />
              <input
                type="text"
                name="name"
                value={editingProduct.name}
                onChange={handleEditChange}
              />
              <input
                type="text"
                name="category"
                value={editingProduct.category}
                onChange={handleEditChange}
              />
              <input
                type="text"
                name="description"
                value={editingProduct.description}
                onChange={handleEditChange}
              />
              <button onClick={() => editProduct(editingProduct)}>Save</button>
              <button onClick={() => setEditingProduct(null)}>Cancel</button>
            </>
          ) : (
            <>
              <img src={`${url}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.description}</p>
              <p>{item.enabled ? 'On' : 'Off'}</p>
              <div>
                <button onClick={() => setEditingProduct(item)}>Edit</button>
                <button onClick={() => toggleProduct(item._id)}>
                  {item.enabled ? 'Disable' : 'Enable'}
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default CompleteList;
