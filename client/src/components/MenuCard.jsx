import React from 'react';

const MenuCard = ({ item, layout = 'default' }) => {
  const getImageUrl = (imageName) => {
    if (imageName.startsWith('http')) return imageName;
    return new URL(`../assets/${imageName}`, import.meta.url).href;
  };
  const imageUrl = getImageUrl(item.image);

  // DEFAULT LAYOUT
  if (layout === 'default') {
    return (
      <div className="group cursor-pointer flex flex-col">
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl mb-4 bg-brand-gray">
          <img src={imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          {item.badge && (
            <div className="absolute top-4 left-4 bg-brand-gold text-brand-dark text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full shadow-lg">
              {item.badge}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        <div className="flex justify-between items-start mb-2 px-1">
          <h3 className="font-serif text-lg font-semibold text-brand-light group-hover:text-brand-gold transition-colors duration-300">{item.title}</h3>
          <span className="text-brand-gold font-bold">{item.price}</span>
        </div>
        <p className="text-brand-light/60 text-sm leading-relaxed px-1">{item.description}</p>
      </div>
    );
  }

  // FEATURED LAYOUT (Large horizontal, text embedded)
  if (layout === 'featured') {
    return (
      <div className="group cursor-pointer relative rounded-2xl overflow-hidden h-full min-h-[300px]">
        <img src={imageUrl} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent"></div>
        
        <div className="absolute bottom-6 left-6 right-6">
          {item.badge && (
            <div className="inline-block bg-brand-gold text-brand-dark text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full shadow-lg mb-3">
              {item.badge}
            </div>
          )}
          <h3 className="font-serif text-3xl font-semibold text-brand-light group-hover:text-brand-gold transition-colors duration-300 mb-2">{item.title}</h3>
          <div className="flex justify-between items-end">
            <p className="text-brand-light/80 border-l border-brand-gold pl-4 text-sm max-w-sm leading-relaxed">{item.description}</p>
            <span className="text-brand-gold font-bold text-2xl">{item.price}</span>
          </div>
        </div>
      </div>
    );
  }

  // HORIZONTAL LAYOUT (Small image left, text right)
  if (layout === 'horizontal') {
    return (
      <div className="group cursor-pointer flex bg-brand-gray/30 hover:bg-brand-gray/60 transition-colors p-4 rounded-2xl items-center border border-transparent hover:border-brand-gray">
        <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-xl mr-6 bg-brand-gray">
           <img src={imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div className="flex-grow">
           <div className="flex justify-between items-start mb-2">
             <h3 className="font-serif text-base font-semibold text-brand-light group-hover:text-brand-gold transition-colors duration-300">{item.title}</h3>
             <span className="text-brand-gold font-bold text-sm">{item.price}</span>
           </div>
           <p className="text-brand-light/50 text-xs leading-relaxed">{item.description}</p>
        </div>
      </div>
    );
  }

  return null;
};

export default MenuCard;
