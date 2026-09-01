import React from 'react';
import './Banner.css';
import backgroundImage from '../../assets/backgroundImage.png'; // The grey background image
import instrumentsImage from '../../assets/instrumentsImage.png'; // The instruments image

const Banner = () => {
  return (
    <div className="banner">
      <img src={backgroundImage} alt="Background" className="background-image" />
      <div className="content">
        <img src={instrumentsImage} alt="Instruments" className="instruments-image" />
        <div className="text-and-button">
          <h2>Using advanced products to keep healthy Life.</h2>
          <button>SHOP NOW</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
