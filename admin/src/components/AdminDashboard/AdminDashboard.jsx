import React, { useState } from 'react';
import Orders from '../Orders/Orders';
import './AdminDashboard.css';
import ListProduct from '../ListProduct/ListProduct';
import AddProduct from '../AddProduct/AddProduct';
import { assets } from '../../assets/assets';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faUser } from '@fortawesome/free-solid-svg-icons';

const AdminDashboard = ({ url }) => {
  const [showOrders, setShowOrders] = useState(false);
  const [productsUpdated, setProductsUpdated] = useState(false);

  const handleProductAdded = () => {
    setProductsUpdated(!productsUpdated);
  };

  return (
    <div className='admin-dashboard'>
      <nav className='navbar'>
        <div className='navbar-right'>
          <FontAwesomeIcon 
            icon={faBell} 
            className='navbar-icon' 
            onClick={() => setShowOrders(!showOrders)} 
          />
          <FontAwesomeIcon icon={faUser} className='navbar-icon' />
        </div>
      </nav>
      {showOrders && <Orders url={url} />}
      <AddProduct url={url} onProductAdded={handleProductAdded} />
      <ListProduct url={url} key={productsUpdated} />
    </div>
  );
};

export default AdminDashboard;
