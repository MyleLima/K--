
import React, { useState } from 'react';
import { User, Product } from '../types';
import { MOCK_PRODUCTS, MOCK_AFFILIATES } from '../constants';
import ProductCard from '../components/ProductCard';
import EditProfileModal from '../components/EditProfileModal';

interface BuyerProfileProps {
  user: User;
  likedIds: string[];
  savedIds: string[];
  followingIds: string[];
  onLike: (id: string) => void;
  onSave: (id: string) => void;
  onUpdateProfile: (data: Partial<User>) => void;
}

const BuyerProfile: React.FC<BuyerProfileProps> = ({ user, likedIds, savedIds, followingIds, onLike, onSave, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<'liked' | 'saved' | 'following'>('liked');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const likedProducts = MOCK_PRODUCTS.filter(p => likedIds.includes(p.id));
  const savedProducts = MOCK_PRODUCTS.filter(p => savedIds.includes(p.id));
  const followedAffiliates = MOCK_AFFILIATES.filter(a => followingIds.includes(a.id));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-center gap-4 py-8 relative">
        <button 
          onClick={() => setIsEditModalOpen(true)}
          className="absolute top-4 right-0 text-[10px] font-black uppercase tracking-widest text-purple-600 bg-purple-50 px-4 py-2 rounded-xl hover:bg-purple-100 transition-colors"
        >
          Editar Perfil
        </button>
        
        <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-red-500 shadow-xl shadow-purple-100">
          <img src={user.avatarUrl} className="w-full h-full rounded-full border-4 border-white object-cover" alt={user.name} />
        </div>
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-gray-900">{user.name}</h2>
          <p className="text-sm font-bold text-purple-600">{user.handle}</p>
          <p className="text-xs text-gray-400 max-w-xs mx-auto">{user.bio}</p>
        </div>
      </div>

      <div className="flex justify-center border-b border-gray-100">
        <div className="flex gap-8">
          {[
            { id: 'liked', label: 'Curtidos', count: likedIds.length },
            { id: 'saved', label: 'Salvos', count: savedIds.length },
            { id: 'following', label: 'Seguindo', count: followingIds.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 px-2 text-sm font-bold transition-all relative ${
                activeTab === tab.id ? 'text-gray-900' : 'text-gray-400'
              }`}
            >
              {tab.label} <span className="ml-1 opacity-60">({tab.count})</span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-purple-600 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="masonry-grid pb-20">
        {activeTab === 'liked' && likedProducts.map(p => (
          <ProductCard key={p.id} product={p} isLiked={true} isSaved={savedIds.includes(p.id)} onLike={onLike} onSave={onSave} />
        ))}
        {activeTab === 'saved' && savedProducts.map(p => (
          <ProductCard key={p.id} product={p} isLiked={likedIds.includes(p.id)} isSaved={true} onLike={onLike} onSave={onSave} />
        ))}
        {activeTab === 'following' && followedAffiliates.length > 0 && (
          <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {followedAffiliates.map(aff => (
              <div key={aff.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-4">
                <img src={aff.avatarUrl} className="w-12 h-12 rounded-full object-cover" alt={aff.name} />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 leading-none">{aff.name}</h4>
                  <p className="text-xs text-gray-500">{aff.handle}</p>
                </div>
                <button className="text-[10px] font-bold bg-gray-100 px-3 py-1.5 rounded-full">Seguindo</button>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'following' && followedAffiliates.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-400 font-medium">Você ainda não segue nenhum curador.</div>
        )}
      </div>

      {isEditModalOpen && (
        <EditProfileModal 
          user={user} 
          onClose={() => setIsEditModalOpen(false)} 
          onSave={onUpdateProfile} 
        />
      )}
    </div>
  );
};

export default BuyerProfile;
