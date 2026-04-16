import React from 'react';

const SoulSection = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-brand-darker">
      {/* Decorative background elements (mocking the plants/vases) */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-brand-gray/50 to-transparent rounded-tr-full opacity-30 blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-brand-gold/10 to-transparent rounded-tl-full opacity-20 blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <h2 className="font-serif text-5xl md:text-6xl text-brand-light mb-8 font-medium tracking-tight">
          The Soul of Asian Avenue
        </h2>
        <p className="text-brand-light/70 text-base md:text-lg max-w-2xl leading-relaxed mb-10 font-light">
          More than a meal, we offer a sanctuary where ancient traditions meet contemporary luxury. Each detail, from the hand-carved stone to the heritage silk, is chosen to elevate your spirit.
        </p>
        <button className="bg-brand-gold text-brand-dark text-xs font-bold tracking-widest px-8 py-4 rounded-full hover:bg-yellow-500 transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-brand-gold/20">
          EXPLORE OUR SPACES
        </button>
      </div>
    </section>
  );
};

export default SoulSection;
