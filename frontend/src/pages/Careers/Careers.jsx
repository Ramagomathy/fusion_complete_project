import React from 'react';
import './Careers.css';
import { assets } from '../../assets/assets';

const Careers = () => {
  return (
    <div className="careers-container">
      <div className="form-container">
        <form className="careers-form">
          <div className="form-group">
            <input type="text" placeholder="First Name" />
            <i className="icon-user"></i>
          </div>
          <div className="form-group">
            <input type="text" placeholder="Mobile" />
            <i className="icon-mobile"></i>
          </div>
          <div className="form-group">
            <input type="text" placeholder="How did you hear about us?" />
            <i className="icon-question"></i>
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email" />
            <i className="icon-email"></i>
          </div>
          <div className="form-group">
            <input type="text" placeholder="Address" />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Landmark" />
          </div>
          <div className="form-group">
            <input type="text" placeholder="State" />
            <i className="icon-state"></i>
          </div>
          <div className="form-group">
            <input type="text" placeholder="City" />
          </div>
          <div className="form-group">
            <label>Upload Resume</label>
            <input type="file" />
          </div>
          <button type="submit" className="submit-button">SUBMIT</button>
        </form>
      </div>
      <div className="image-container">
        <img src={assets.Career} alt="Career" />
      </div>
    </div>
  );
}

export default Careers;
