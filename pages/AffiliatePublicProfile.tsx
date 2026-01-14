
import React from 'react';
import { MOCK_AFFILIATES, MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

interface AffiliatePublicProfileProps {
  affiliateId: string;
  isFollowing: boolean;
  onFollow: (id: string) => void;
  onLike: (id: string) => void;
  onSave: (id: string) => void;
  likedIds: string[];
  savedIds: string[];
}

const AffiliatePublicProfile: React.FC<AffiliatePublicProfileProps> = ({ 
  affiliateId, isFollowing, onFollow, onLike, onSave, likedIds, savedIds 
}) => {
  const affiliate = MOCK_AFFILIATES.find(a => a.id === affiliateId) || MOCK_AFFILIATES[0];
  const products = MOCK_PRODUCTS.filter(p => p.affiliateId === affiliateId);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col items-center gap-6 py-10 bg-white rounded-[3rem] shadow-sm border border-gray-100">
        <div className="relative">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-red-500">
            <img src={affiliate.avatarUrl} className="w-full h-full rounded-full border-4 border-white object-cover" alt={affiliate.name} />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-tighter">Verified</div>
        </div>
        
        <div className="text-center max-w-md px-6 space-y-3">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">{affiliate.name}</h2>
            <p className="text-purple-600 font-bold text-sm">{affiliate.handle}</p>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">{affiliate.bio}</p>
          
          <div className="flex items-center justify-center gap-6 pt-2">
            <div className="text-center">
              <span className="block font-black text-gray-900">{(affiliate.metrics.views / 1000).toFixed(1)}k</span>
              <span className="block text-[10px] font-bold text-gray-400 uppercase">Visitas</span>
            </div>
            <div className="text-center">
              <span className="block font-black text-gray-900">{affiliate.metrics.likes}</span>
              <span className="block text-[10px] font-bold text-gray-400 uppercase">Likes</span>
            </div>
          </div>

          <button 
            onClick={() => onFollow(affiliateId)}
            className={`w-full max-w-[200px] mt-4 py-3 rounded-2xl font-bold text-sm transition-all shadow-lg ${
              isFollowing 
                ? 'bg-gray-100 text-gray-900 shadow-none' 
                : 'k-gradient text-white shadow-purple-200 hover:scale-105 active:scale-95'
            }`}
          >
            {isFollowing ? 'Seguindo' : 'Seguir Curador'}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900 px-2">Vitrine de Curadoria</h3>
        <div className="masonry-grid">
          {products.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              isLiked={likedIds.includes(p.id)} 
              isSaved={savedIds.includes(p.id)} 
              onLike={onLike} 
              onSave={onSave} 
              hideAffiliate 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AffiliatePublicProfile;
