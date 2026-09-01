import React, { useState, useEffect } from 'react';
import './List.css';
import axios from 'axios';

const List = ({ url }) => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${url}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        console.error("Error fetching products");
      }
    } catch (error) {
      console.error("Error fetching products", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className='product-list'>
      <h2>Product List</h2>
      <div className="list-table-format title">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Description</b>
      </div>
      {products.map((item, index) => (
        <div key={index} className='list-table-format'>
          <img src={`${url}/images/` + item.image} alt="" />
          <p>{item.name}</p>
          <p>{item.category}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default List;
