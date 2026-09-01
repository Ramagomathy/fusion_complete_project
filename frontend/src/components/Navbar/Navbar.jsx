import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ setShowLogin, scrollToSection }) => {
    const [menu, setMenu] = useState("Home");
    const [isProductDropdownVisible, setProductDropdownVisible] = useState(false);
    const { token, setToken } = useContext(StoreContext);
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/");
    };

    const handleMenuClick = (section) => {
        setMenu(section);
        scrollToSection(section);
    };

    return (
        <div className='navbar'>
            <div className='navbar-top'>
                <div className='logo'>
                    <img src={assets.logo} alt="Logo" />
                </div>
                <div className='search-bar'>
                    <img src={assets.search_icon} alt="Search Icon" className="search-icon" />
                </div>
                {!token ?
                    <button className='sign-in-button' onClick={() => setShowLogin(true)}>Sign In</button> :
                    <div className='navbar-profile'>
                        <img src={assets.pro} alt="Profile_icon" />
                        <ul className='nav-profile-dropdown'>
                            <li onClick={logout}><img src={assets.logout} alt="logout" />LogOut</li>
                        </ul>
                    </div>
                }
            </div>
            <ul className='navbar-menu'>
                <li onClick={() => handleMenuClick("Home")} className={menu === "Home" ? "active" : ""}>Home</li>
                <li onClick={() => handleMenuClick("Profile")} className={menu === "Profile" ? "active" : ""}>Profile</li>
                <li onClick={() => handleMenuClick("Product")} className={menu === "Product" ? "active" : ""}>Products</li>
                <li onClick={() => handleMenuClick("Media")} className={menu === "Media" ? "active" : ""}>Media</li>
                <li onClick={() => handleMenuClick("Careers")} className={menu === "Careers" ? "active" : ""}>Careers</li>
                <li onClick={() => handleMenuClick("Clients")} className={menu === "Clients" ? "active" : ""}>Clients</li>
                <li onClick={() => handleMenuClick("Contact-Us")} className={menu === "Contact-Us" ? "active" : ""}>Contact Us</li>
            </ul>
        </div>
    );
};

export default Navbar;
