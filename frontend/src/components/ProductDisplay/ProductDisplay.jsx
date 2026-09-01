import React, { useContext } from 'react';
import './ProductDisplay.css';
import { StoreContext } from '../../context/StoreContext';
import ProductItem from '../ProductItem/ProductItem';


const ProductDisplay = ({ category }) => {
  const { prod_list } = useContext(StoreContext);

  const filteredProducts = category === "All"
    ? prod_list
    : prod_list.filter(product => product.category === category);

  return (
    <div className='product-display' id='product-display'>
            <h1 className='product-title'>Our<br></br><span className='product-subtitle'>Products</span></h1>
      <div className="product-display-list">
        {filteredProducts.map((item) => (
          <ProductItem
            key={item.id}
            id={item.id}
            name={item.name}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductDisplay;
