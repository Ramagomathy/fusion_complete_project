import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const handleShopNowClick = () => {
      window.location.href = 'form.html';
  };

  return (
    <div className='header'>
      <div className="header-contents">
        <p>
          A new system <br></br>to get the<br></br> best Healthcare
        </p>
        <button onClick={handleShopNowClick}>Make Appointment</button>
      </div>
    </div>
  );
}

export default Header;
