
import React, { useState } from 'react';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  likedIds: string[];
  savedIds: string[];
  onLike: (id: string) => void;
  onSave: (id: string) => void;
  onAffiliateClick: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ likedIds, savedIds, onLike, onSave, onAffiliateClick }) => {
  const [activeCategory, setActiveCategory] = useState('Tudo');

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    activeCategory === 'Tudo' || p.category === activeCategory
  );

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="bg-gray-900 rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative min-h-[300px] flex items-center">
        <div className="relative z-10 max-w-lg space-y-4">
          <span className="text-red-400 font-black text-xs uppercase tracking-[0.3em]">Trending Now</span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Descubra o melhor da <span className="k-text-gradient">Coreia</span> em um só lugar.
          </h2>
          <p className="text-gray-400 text-sm font-medium">Curadoria exclusiva de moda, beleza e lifestyle coreano com links diretos dos melhores marketplaces.</p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 md:opacity-100 pointer-events-none">
          <img src="https://picsum.photos/seed/k-hero/800/800" className="w-full h-full object-cover" alt="K-Style" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gray-900"></div>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide no-scrollbar -mx-4 px-4 sticky top-[64px] z-30 bg-[#f8f7ff]/80 backdrop-blur-sm pt-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border-2 ${
              activeCategory === cat 
                ? 'bg-gray-900 text-white border-gray-900 shadow-lg' 
                : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="masonry-grid pb-20">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id}
            product={product}
            isLiked={likedIds.includes(product.id)}
            isSaved={savedIds.includes(product.id)}
            onLike={onLike}
            onSave={onSave}
            onAffiliateClick={onAffiliateClick}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
