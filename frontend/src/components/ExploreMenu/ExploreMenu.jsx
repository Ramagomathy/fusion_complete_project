import React from 'react';
import './ExploreMenu.css';
import { Product_list } from '../../assets/assets';

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className='explore-product' id='explore-product'>
      <h1 className='explore-product-title'>Product <br></br><span className='explore-product-subtitle'>Categories</span></h1>
      <div className="explore-product-grid">
        {Product_list.map((item, index) => (
          <div
            onClick={() => setCategory(prev => (prev === item.product_name ? 'All' : item.product_name))}
            key={index}
            className={`explore-product-grid-item ${category === item.product_name ? 'active' : ''}`}
          >
            <img src={item.product_image} alt={item.product_name} />
            <p>{item.product_name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;






