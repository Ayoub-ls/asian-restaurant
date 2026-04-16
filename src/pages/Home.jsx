import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import MenuCard from '../components/MenuCard';
import SoulSection from '../components/SoulSection';
import Footer from '../components/Footer';
import { menuCategories, menuItems } from '../data/mockData';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />

        {/* Culinary Chapters Section */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-4xl text-brand-light mb-4">Culinary Chapters</h2>
            <p className="text-brand-light/60 text-sm max-w-lg leading-relaxed">
              Each section of our menu is a curated journey through the rich landscapes of Asian gastronomy, prepared with ineluctable precision.
            </p>
            
            <CategoryFilter 
              categories={menuCategories} 
              activeCategory={activeCategory} 
              onSelect={setActiveCategory} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mt-16">
            {filteredItems.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <SoulSection />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
