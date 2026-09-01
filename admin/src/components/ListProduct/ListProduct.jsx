import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faToggleOn, faToggleOff } from '@fortawesome/free-solid-svg-icons';
import './ListProduct.css';

const ListProduct = ({ url, refreshProducts }) => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('');

  const itemsPerPage = 6;

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${url}/api/product/complete`);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshProducts]);

  const toggleProduct = async (productId) => {
    try {
      const response = await axios.put(`${url}/api/product/toggle`, { id: productId });
      if (response.data.success) {
        fetchProducts();
      }
    } catch (error) {
      console.error('Error toggling product:', error);
    }
  };

  const editProduct = (product) => {
    setEditingProduct(product);
    // Additional logic for editing can be implemented here
  };

  const filteredProducts = products
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === 'description') {
        return a.description.localeCompare(b.description);
      } else if (sortOption === 'category') {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className='product-list'>
      <div className='search-sort'>
        <input 
          type='text' 
          placeholder='Search by name' 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value=''>Sort By</option>
          <option value='description'>Description</option>
          <option value='category'>Category</option>
        </select>
      </div>
      <div className='products'>
        {paginatedProducts.map(product => (
          <div key={product._id} className='product'>
            <img src={`${url}/images/${product.image}`} alt={product.name} />
            <div className='product-details'>
              <p>Name: {product.name}</p>
              <p>Interest: {product.description}</p>
              <p>Department: {product.category}</p>
            </div>
            <div className='product-actions'>
              <FontAwesomeIcon 
                icon={faEdit} 
                onClick={() => editProduct(product)} 
              />
              <FontAwesomeIcon 
                icon={product.isActive ? faToggleOn : faToggleOff} 
                onClick={() => toggleProduct(product._id)} 
              />
            </div>
          </div>
        ))}
      </div>
      <div className='pagination'>
        {Array(Math.ceil(filteredProducts.length / itemsPerPage)).fill().map((_, index) => (
          <button 
            key={index + 1} 
            onClick={() => setCurrentPage(index + 1)}
            className={currentPage === index + 1 ? 'active' : ''}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ListProduct;
