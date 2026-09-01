import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfileComponent.css';
import { assets } from '../../assets/assets';

const ProfileComponent = () => {
  const navigate = useNavigate();

  const handleMoreClick = () => {
    navigate('/about-us');
  };

  return (
    <div className='profile'>
      <div className="profile-container">
        <div className="profile-text">
          <p className="about-heading">About</p>
          <p className="fusion-green-heading">Fusion Green</p>
          <p className="description">
            Over the years, we have steadily grown into a well-known and respected organisation. 
            Now established as one of the leading distributors in Tamil Nadu, we understand the 
            requirements of the increasing demands in the healthcare industry and do our best to 
            meet them.
          </p>
          <button className="more-button" onClick={handleMoreClick}>More about us</button>
        </div>
        <div className="profile-image-frame">
          <img src={assets.profile_image} alt="Profile" className="profile-image" />
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
