import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  // Helper to determine active state styling
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Top Navbar */}
      <nav className="fixed w-full z-50 px-8 py-4 bg-brand-dark/90 backdrop-blur-md flex items-center justify-between border-b border-brand-gray">
        {/* Logo */}
        <Link to="/" className="font-serif text-2xl text-brand-gold font-bold tracking-wider hover:opacity-80 transition-opacity">
          Asian Avenue
        </Link>

        {/* Center Links (Desktop only) */}
        <div className="hidden lg:flex items-center space-x-8 text-xs font-semibold tracking-[0.2em] text-brand-light">
          <Link to="/menu" className={`hover:text-brand-gold transition-colors duration-300 relative ${isActive('/menu') ? "text-brand-gold after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-brand-gold after:bottom-[-4px] after:left-0" : ""}`}>MENU</Link>
          <Link to="/booking" className={`hover:text-brand-gold transition-colors duration-300 ${isActive('/booking') ? "text-brand-gold" : ""}`}>RESERVATIONS</Link>
          <Link to="/about" className={`hover:text-brand-gold transition-colors duration-300 ${isActive('/about') ? "text-brand-gold" : ""}`}>THE EXPERIENCE</Link>
          <Link to="#" className="hover:text-brand-gold transition-colors duration-300">GALLERY</Link>
          <Link to="#" className="hover:text-brand-gold transition-colors duration-300">LOCATIONS</Link>
        </div>

        {/* Right Actions (Desktop only) */}
        <div className="hidden lg:flex items-center space-x-6">
          <button className="text-brand-light hover:text-brand-gold transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <Link to="/booking" className="bg-brand-red text-white text-xs font-semibold tracking-wider px-6 py-3 rounded-sm hover:bg-red-800 transition-colors duration-300 inline-block">
            BOOK A TABLE
          </Link>
        </div>
        
        {/* Mobile Spacer to keep logo centered or aligned nicely, optional search icon */}
        <div className="lg:hidden flex items-center space-x-4">
          <button className="text-brand-light hover:text-brand-gold transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Navigation - Modern Floating Island */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-[400px] z-[100] bg-[#111111]/95 backdrop-blur-xl border border-brand-gray rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.8)] px-2 py-2 flex justify-between items-center">
        
        <Link to="/" className={`flex flex-col items-center justify-center w-1/4 py-2 rounded-[1.5rem] transition-colors ${isActive('/') ? 'bg-brand-gray/50 text-brand-gold' : 'text-brand-light/50 hover:text-brand-light'}`}>
          <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          <span className="text-[9px] font-bold tracking-widest uppercase">Home</span>
        </Link>
        
        <Link to="/menu" className={`flex flex-col items-center justify-center w-1/4 py-2 rounded-[1.5rem] transition-colors ${isActive('/menu') ? 'bg-brand-gray/50 text-brand-gold' : 'text-brand-light/50 hover:text-brand-light'}`}>
          <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7"/></svg>
          <span className="text-[9px] font-bold tracking-widest uppercase">Menu</span>
        </Link>
        
        <Link to="/about" className={`flex flex-col items-center justify-center w-1/4 py-2 rounded-[1.5rem] transition-colors ${isActive('/about') ? 'bg-brand-gray/50 text-brand-gold' : 'text-brand-light/50 hover:text-brand-light'}`}>
          <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
          <span className="text-[9px] font-bold tracking-widest uppercase">About</span>
        </Link>
        
        <Link to="/booking" className={`flex flex-col items-center justify-center w-1/4 py-2 rounded-[1.5rem] transition-colors ${isActive('/booking') ? 'bg-brand-red text-white' : 'text-brand-light/50 hover:text-brand-light'}`}>
          <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          <span className="text-[9px] font-bold tracking-widest uppercase">Reserve</span>
        </Link>
        
      </div>
    </>
  );
};

export default Navbar;
