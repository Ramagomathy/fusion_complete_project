import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import {NavLink} from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className='sidebar-options'>
            <NavLink to='/add' className="sidebar-option">
                <img src={assets.add_icon} alt="Add Icon" />
                <p>Add Items</p>
            </NavLink >
            <NavLink to='/list' className="sidebar-option">
                <img src={assets.order_icon} alt="Icon" />
                <p>List Items</p>
            </NavLink >
            <NavLink to='/orders' className="sidebar-option">
                <img src={assets.order_icon} alt="Icon" />
                <p>Orders</p>
            </NavLink >
            <NavLink to='/completeList' className="sidebar-option">
                <img src={assets.list_icon} alt="Icon" />
                <p>Complete list</p>
            </NavLink >
        </div>
      
    </div>
  )
}

export default Sidebar
