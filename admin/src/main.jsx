import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faEdit, faToggleOn, faToggleOff, faBell, faUser } from '@fortawesome/free-solid-svg-icons';

// Add only icons to the library
library.add(faEdit, faToggleOn, faToggleOff, faBell, faUser);

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
