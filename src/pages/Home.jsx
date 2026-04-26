import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import MenuCard from '../components/MenuCard';
import SoulSection from '../components/SoulSection';
import Footer from '../components/Footer';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('');
  const [menuCategories, setMenuCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then(res => res.json()),
      fetch('/api/menu').then(res => res.json())
    ]).then(([categories, items]) => {
      if (categories.error || items.error) {
        console.error("Backend Error:", categories.error || items.error);
        setLoading(false);
        return;
      }
      if (Array.isArray(categories)) setMenuCategories(categories);
      if (Array.isArray(items)) setMenuItems(items);
      setActiveCategory(Array.isArray(categories) ? categories[0] || '' : '');
      setLoading(false);
    }).catch(err => {
      console.error("Error fetching data", err);
      setLoading(false);
    });
  }, []);

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  if (loading) {
     return (
       <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
         <div className="text-brand-gold text-sm tracking-widest uppercase animate-pulse">Loading Experience...</div>
       </div>
     );
  }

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
              <MenuCard key={item._id} item={item} />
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
