import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing local images
import banner from '../assets/about-images/about-banner.png';
import chefImg from '../assets/about-images/chef-img.png';
import gallery3 from '../assets/about-images/abt4.png';
import gallery2 from '../assets/about-images/abt2.png';
import gallery1 from '../assets/about-images/abt3.png';

const About = () => {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Navbar />

      {/* Hero Banner Space - Dark, transparent gradient */}
      <section className="relative h-[75vh] flex flex-col items-center justify-center text-center pt-24">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 mix-blend-overlay"
          style={{ backgroundImage: `url(${banner})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-brand-dark/80"></div>

        <div className="relative z-10 max-w-4xl px-6">
          <p className="text-brand-gold text-[10px] font-bold tracking-[0.3em] mb-8">EST. 1984</p>
          <h1 className="font-serif text-6xl md:text-8xl font-bold leading-tight mb-6 text-brand-light">
            Heritage in every<br />
            <span className="italic text-[#E1A0A0] font-normal tracking-tight">brushstroke.</span>
          </h1>
          <p className="text-brand-light/70 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mt-8 font-light">
            A sanctuary where ancient culinary traditions meet modern precision. We curate experiences that transcend the palate.
          </p>
        </div>
      </section>

      {/* The Story Section - Alternate Layout (Text Left, Image Right) */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="md:w-1/2">
          <h2 className="font-serif text-4xl text-brand-light mb-8 leading-snug">The Story of<br />Asian Avenue</h2>
          <div className="space-y-6 text-brand-light/70 text-sm leading-relaxed font-light">
            <p>
              Founded by Master Chef Kenji Sato, Asian Avenue began as a small teahouse in the heart of Kyoto. Over four decades, it has evolved into a global benchmark for Pan-Asian excellence, maintaining the same commitment to "Omotenashi" — the art of selfless hospitality.
            </p>
            <p className="italic border-l border-brand-gold pl-6 text-brand-light/60 my-8 py-2">
              "We do not just cook food; we compose stories using the freshest elements of nature. Every plate is a landscape."
            </p>
          </div>
        </div>
        <div className="md:w-1/2 w-full">
          <div className="relative h-[450px] w-full rounded-2xl overflow-hidden hover:opacity-95 transition-opacity duration-500 shadow-2xl">
            <img
              src={chefImg}
              alt="Chef preparing sushi"
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-[#0a0a0a] border-y border-brand-gray/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl text-brand-light mb-4 text-center">The Pillars of Our Craft</h2>
          <p className="text-brand-gold text-[10px] font-bold tracking-[0.2em] mb-16 uppercase text-center flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-brand-gold/30"></span>
            Excellence in Heritage
            <span className="w-8 h-[1px] bg-brand-gold/30"></span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 mt-20">
            {/* Pillar 1 */}
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-brand-gray flex items-center justify-center mb-8 group-hover:border-brand-gold transition-colors duration-500 bg-[#121212]">
                <svg className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.173 5.9 16.173L5.343 20 7 18.5S8.38 10.3 17 8z" /></svg>
              </div>
              <h3 className="font-serif text-xl mb-4 text-brand-light">Fresh Ingredients</h3>
              <p className="text-brand-light/50 text-xs leading-relaxed max-w-xs text-center font-light">
                Sourced daily from local organic farms and artisanal Japanese markets to ensure peak seasonal flavor.
              </p>
            </div>
            {/* Pillar 2 */}
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-brand-gray flex items-center justify-center mb-8 group-hover:border-brand-gold transition-colors duration-500 bg-[#121212]">
                <svg className="w-5 h-5 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
              </div>
              <h3 className="font-serif text-xl mb-4 text-brand-light">Traditional Techniques</h3>
              <p className="text-brand-light/50 text-xs leading-relaxed max-w-xs text-center font-light">
                Centuries-old fermenting, smoking, and knife-work methods preserved by our lineage of masters.
              </p>
            </div>
            {/* Pillar 3 */}
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-brand-gray flex items-center justify-center mb-8 group-hover:border-brand-gold transition-colors duration-500 bg-[#121212]">
                <svg className="w-5 h-5 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
              </div>
              <h3 className="font-serif text-xl mb-4 text-brand-light">Expert Chefs</h3>
              <p className="text-brand-light/50 text-xs leading-relaxed max-w-xs text-center font-light">
                Led by Michelin-starred veterans who treat every kitchen service as a high-performance ritual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Gallery Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="grid grid-cols-1 gap-8 md:gap-12">
            <div className="h-[300px] rounded-2xl overflow-hidden relative group">
              <img src={gallery1} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" alt="Restaurant Ambiance" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 h-auto md:h-[250px]">
              <div className="h-[250px] md:h-full rounded-2xl overflow-hidden relative group">
                <img src={gallery2} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" alt="Culinary Details" />
              </div>
              <div className="h-[250px] md:h-full rounded-2xl overflow-hidden relative group">
                <img src={gallery3} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" alt="Craftsmanship" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 text-center max-w-2xl mx-auto px-6 border-t border-brand-gray/30 mt-12">
        <h2 className="font-serif text-4xl mb-6 text-brand-light">Begin Your Journey</h2>
        <p className="text-brand-light/50 text-sm mb-12 font-light leading-relaxed">
          Spaces are limited. We invite you to secure your table at Asian Avenue for an unforgettable evening of culinary mastery.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="bg-brand-red w-full sm:w-auto text-white text-[11px] font-bold tracking-widest px-8 py-4 rounded-full hover:bg-red-800 hover:shadow-[0_0_20px_rgba(163,29,36,0.3)] transition-all duration-300">
            RESERVE NOW
          </button>
          <button className="bg-transparent w-full sm:w-auto border border-brand-light/20 text-brand-light text-[11px] font-bold tracking-widest px-8 py-4 rounded-full hover:bg-brand-light hover:text-brand-dark transition-all duration-300">
            VIEW MENU
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
