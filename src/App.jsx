import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Booking from './pages/Booking';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminMenu from './pages/Admin/AdminMenu';
import AdminBookings from './pages/Admin/AdminBookings';
import { Navigate } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<Booking />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/menu" replace />} />
          <Route path="menu" element={<AdminMenu />} />
          <Route path="bookings" element={<AdminBookings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
