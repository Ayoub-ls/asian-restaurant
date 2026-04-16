import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MenuCard from '../components/MenuCard';
import { menuCategories, menuItems } from '../data/mockData';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Use all items if activeCategory is ALL, else filter. But design shows sections if ALL? 
  // Let's just implement filtering, but if it's the first category, we show the complex layout as designed, 
  // or just show the complex layout for "ALL" and simple grid for specific categories.
  // The design image shows the full menu flowing down securely. So I will display all sections
  // if activeCategory is ALL (or just display all sections anyway and scroll? No, "Add a category filter (interactive)").

  // For simplicity, let's just render the sections if they match the activeCategory OR if activeCategory is "ALL".
  // Actually, I'll add "ALL" to categories.
  const categoriesWithAll = ['ALL', ...menuCategories];
  const currentNav = activeCategory;

  const sushiItems = menuItems.filter(i => i.category === "SUSHI & SASHIMI");
  const mainItems = menuItems.filter(i => i.category === "MAIN COURSES");
  const platesItems = menuItems.filter(i => i.category === "SMALL PLATES");

  const showSection = (cat) => currentNav === 'ALL' || currentNav === cat;

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-brand-light font-sans">
      <Navbar />

      {/* Header Section */}
      <div className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto border-b border-brand-gray">
        <p className="text-brand-gold text-[10px] font-bold tracking-[0.2em] uppercase mb-6">Curated Selection</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="font-serif text-6xl md:text-7xl font-bold tracking-tight text-white leading-none">
              The Culinary<br />
              <span className="italic font-normal text-[#e6b3b3]">Anthology</span>
            </h1>
          </div>
          <p className="text-brand-light/70 text-sm max-w-sm leading-relaxed">
            A dialogue between traditional Japanese heritage and contemporary culinary precision. Each dish is a deliberate movement in our seasonal symphony.
          </p>
        </div>
      </div>

      {/* Sticky Filter Nav */}
      <div className="sticky top-[72px] z-40 bg-[#0D0D0D]/90 backdrop-blur-md border-b border-brand-gray px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex overflow-x-auto py-6 gap-8 no-scrollbar">
          {categoriesWithAll.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-2 ${currentNav === cat ? 'text-brand-gold' : 'text-brand-light/50 hover:text-brand-light'
                }`}
            >
              {currentNav === cat && <span className="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-24">

        {/* 1. SUSHI & SASHIMI */}
        {showSection("SUSHI & SASHIMI") && (
          <section>
            <h2 className="font-serif text-3xl text-brand-light mb-10">Sushi & Sashimi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {sushiItems.map(item => (
                <MenuCard key={item.id} item={item} layout="default" />
              ))}
            </div>
          </section>
        )}

        {/* 2. MAIN COURSES */}
        {showSection("MAIN COURSES") && (
          <section>
            <h2 className="font-serif text-3xl text-brand-light mb-10">Main Courses</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Featured (assume first item is Signature Cod) */}
              <div className="h-full">
                {mainItems.length > 0 && <MenuCard item={mainItems[0]} layout="featured" />}
              </div>
              {/* Right Stack */}
              <div className="flex flex-col gap-4 justify-between h-full">
                {mainItems.slice(1).map(item => (
                  <MenuCard key={item.id} item={item} layout="horizontal" />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 3. SMALL PLATES */}
        {showSection("SMALL PLATES") && (
          <section>
            <h2 className="font-serif text-3xl text-brand-light mb-10">Small Plates</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Large (Edamame) */}
              <div className="lg:col-span-1 h-[400px]">
                {platesItems.length > 0 && <MenuCard item={platesItems[0]} layout="featured" />}
              </div>
              {/* Right Grid */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                {platesItems.slice(1).map(item => (
                  <MenuCard key={item.id} item={item} layout="default" />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Fallback for other categories if we want to show them simply */}
        {categoriesWithAll.filter(c => !["ALL", "SUSHI & SASHIMI", "MAIN COURSES", "SMALL PLATES"].includes(c)).map(cat => {
          if (!showSection(cat)) return null;
          const items = menuItems.filter(i => i.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat}>
              <h2 className="font-serif text-3xl text-brand-light mb-10 capitalize">{cat.toLowerCase()}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {items.map(item => (
                  <MenuCard key={item.id} item={item} layout="default" />
                ))}
              </div>
            </section>
          )
        })}

      </main>

      <Footer />
    </div>
  );
};

export default Menu;
