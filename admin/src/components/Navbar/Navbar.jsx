import React from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';

const Navbar = () => {
  const handleLogout = () => {
    // Clear any stored tokens or session data
    localStorage.removeItem('token');
    // Redirect to frontend
    window.location.href = 'http://localhost:5173';
  };

  return (
    <div className='navbar'>
      <img className='logo' src={assets.logo} alt="Logo" />
      <img className='profile' src={assets.profile} alt="Profile" />
      <button className='logout-button' onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Navbar;
