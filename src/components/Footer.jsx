import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] pt-20 pb-8 px-6 md:px-12 border-t border-brand-gray">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Col */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-serif text-2xl text-brand-gold font-bold mb-6">Asian Avenue</h2>
          <p className="text-brand-light/60 text-sm leading-relaxed max-w-sm mb-8">
            Defining the pinnacle of Asian culinary arts through a relentless pursuit of perfection, heritage, and the finest seasonal ingredients.
          </p>
          {/* Social Icons Placeholder */}
          <div className="flex space-x-4">
            {[1, 2, 3].map((item) => (
              <a key={item} href="#" className="w-10 h-10 rounded-full bg-brand-gray flex items-center justify-center text-brand-light/70 hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300">
                <span className="w-4 h-4 block bg-current opacity-80" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></span>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Col */}
        <div className="col-span-1">
          <h3 className="text-brand-gold text-xs font-bold tracking-widest uppercase mb-6">Navigation</h3>
          <ul className="space-y-4 text-sm text-brand-light/70">
            <li><a href="#" className="hover:text-brand-gold transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Menus</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Private Dining</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Reservations</a></li>
          </ul>
        </div>

        {/* Newsletter Col */}
        <div className="col-span-1">
          <h3 className="text-brand-gold text-xs font-bold tracking-widest uppercase mb-6">Newsletter</h3>
          <p className="text-brand-light/60 text-sm mb-4">
            Receive exclusive invitations and updates on new seasonal tasting menus.
          </p>
          <div className="flex bg-brand-gray rounded-full p-1 overflow-hidden">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent border-none outline-none text-sm text-brand-light px-4 w-full placeholder:text-brand-light/30"
            />
            <button className="w-10 h-10 rounded-full bg-brand-red flex-shrink-0 flex items-center justify-center text-white hover:bg-red-800 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
        
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-brand-gray text-center md:text-left">
        <p className="text-brand-light/40 text-xs">
          &copy; 2024 Asian Avenue. Excellence in Heritage.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
