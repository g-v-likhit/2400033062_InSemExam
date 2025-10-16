import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import All from './components/All';
import Stationery from './components/Stationery';
import Bag from './components/Bag';
import Electronics from './components/Electronics';
import './App.css'; 

const App = () => {
  return (
    // 1. BrowserRouter wraps the entire application
    <BrowserRouter>
      <nav className="navbar">
        
        <Link to="/All">All</Link>
        <Link to="/Stationery">Stationery</Link>
        <Link to="/Bag">Bag</Link>
        <Link to="/Electronics">Electronics</Link>
      </nav>

      <div className="content">
        
<Routes>
 
  <Route path="/" element={<Navigate to="/All" replace />} /> 

  
  <Route path="/All" element={<All />} />
  <Route path="/Stationery" element={<Stationery />} />
  <Route path="/Bag" element={<Bag />} />
  <Route path="/Electronics" element={<Electronics />} />
</Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;