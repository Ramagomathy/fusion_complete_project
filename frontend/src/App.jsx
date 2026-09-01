import React, { useState, useRef } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import Careers from './pages/Careers/Careers';
import AboutUs from './pages/AboutUs/AboutUs';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const profileRef = useRef(null);
  const productRef = useRef(null);
  const clientRef = useRef(null);
  const footerRef = useRef(null);

  const scrollToSection = (section) => {
    if (section === "Home") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === "Profile" && profileRef.current) {
      profileRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === "Product" && productRef.current) {
      productRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === "Clients" && clientRef.current) {
      clientRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === "Contact-Us" && footerRef.current) {
      footerRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === "Careers") {
      navigate("/careers");
    }
  };

  const refs = {
    profileRef,
    productRef,
    clientRef,
    footerRef,
  };

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} scrollToSection={scrollToSection} />
        <Routes>
          <Route 
            path='/' 
            element={<Home selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} refs={refs} />} 
          />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path='/form' element={() => {
            window.location.href = `${process.env.PUBLIC_URL}/form.html`;
            return null;
          }} />
        </Routes>
      </div>
      <Footer ref={footerRef} scrollToSection={scrollToSection} />
    </>
  );
};

export default App;
