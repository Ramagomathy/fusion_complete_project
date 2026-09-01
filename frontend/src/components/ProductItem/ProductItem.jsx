import React, { useContext } from 'react';
import './ProductItem.css';
import { StoreContext } from '../../context/StoreContext';

const ProductItem = ({ id, name, description, image }) => {
  const {url}=useContext(StoreContext);
  return (
    <div className='product-item'>
      <div className="product-item-img-container">
        <img className='product-item-image' src={url+"/images/"+image} alt={name} />
      </div>
      <div className="product-item-info">
        <div className="product-item-name">
          <p>{name}</p>
        </div>
        <p className='product-item-desc'>{description}</p>
      </div>
    </div>
  );
};

export default ProductItem;
