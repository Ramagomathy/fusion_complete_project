import React from 'react';
import './Footer.css';
import facebook from '../../assets/facebook.png';
import twitter_logo from '../../assets/twitter_logo.png';
import instagram from '../../assets/instagram.png';
import whatsapp from '../../assets/whatsapp.png';
import linkedin from '../../assets/linkedin.png';
import youtube from '../../assets/youtube.png';

const Footer = React.forwardRef(({ scrollToSection }, ref) => {
  return (
    <div className='footer' id='footer' ref={ref}>
      <div className="footer-left">
        <div className="footer-nav">
          <ul>
            <li onClick={() => scrollToSection("Home")}>Home</li>
            <li onClick={() => scrollToSection("Profile")}>Profile</li>
            <li onClick={() => scrollToSection("Product")}>Products</li>
            <li onClick={() => scrollToSection("Media")}>Media</li>
            <li onClick={() => scrollToSection("Careers")}>Careers</li>
            <li onClick={() => scrollToSection("Clients")}>Clients</li>
            <li onClick={() => scrollToSection("Contact-Us")}>Contact Us</li>
          </ul>
        </div>
        <div className="footer-contact-info">
          <p><i className="fas fa-phone"></i> <a href="tel:+914448585603">+91 4448585603</a>, <a href="tel:+919677144414">96771 44414</a></p>
          <p><i className="fas fa-envelope"></i> <a href="mailto:contact@fusion.com">contact@fusion.com</a></p>
          <p><i className="fas fa-globe"></i> <a href="http://fusiongreen.in" target="_blank" rel="noopener noreferrer">fusiongreen.in</a></p>
          <p>"Krishna" Ground Floor No. 51/6, First link street, Raghavan Colony, AshokNagar Chennai- 600 083. Tamilnadu, India.</p>
        </div>
      </div>
      <div className="footer-right">
        <div className="footer-social-icons">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <img src={facebook} alt="facebook" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <img src={twitter_logo} alt="twitter" />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
            <img src={instagram} alt="instagram" />
          </a>
          <a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer">
            <img src={whatsapp} alt="whatsapp" />
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
            <img src={linkedin} alt="linkedIn" />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
            <img src={youtube} alt="youtube" />
          </a>
        </div>
        <p>© 2023. All Rights Reserved.</p>
      </div>
    </div>
  );
});

export default Footer;
