import React from 'react';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        {/* Gradient overlays for depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-darker via-brand-dark/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="max-w-xl">
          <p className="text-brand-gold text-xs font-bold tracking-[0.3em] mb-4">
            EXCELLENCE IN HERITAGE
          </p>
          <h1 className="font-serif text-7xl md:text-8xl leading-none mb-10 text-white font-bold tracking-tight">
            Asian<br />
            <span className="text-brand-gold italic font-normal">Avenue</span>
          </h1>
          
          <div className="flex items-center space-x-6">
            <button className="bg-brand-red text-white text-xs font-bold tracking-wider px-8 py-3 rounded-full hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-brand-red/20">
              VIEW MENU
            </button>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-[1px] bg-brand-gold/50"></div>
              <a href="#" className="text-xs font-semibold tracking-widest text-brand-light hover:text-brand-gold transition-colors duration-300">
                OUR STORY
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
