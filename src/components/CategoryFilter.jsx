import React from 'react';

const CategoryFilter = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap items-center gap-4 mt-8">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`px-8 py-2.5 rounded-full text-xs font-semibold tracking-widest transition-all duration-300 ${
              isActive
                ? 'bg-brand-gold text-brand-dark shadow-lg shadow-brand-gold/20'
                : 'bg-transparent text-brand-light border border-brand-light/20 hover:border-brand-gold/50 hover:text-brand-gold'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
