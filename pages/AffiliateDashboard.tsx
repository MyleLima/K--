
import React, { useState, useRef } from 'react';
import { User, Product } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import EditProfileModal from '../components/EditProfileModal';

interface AffiliateDashboardProps {
  affiliate: User;
  onUpdateProfile: (data: Partial<User>) => void;
}

const AffiliateDashboard: React.FC<AffiliateDashboardProps> = ({ affiliate, onUpdateProfile }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newProductImage, setNewProductImage] = useState<string | null>(null);
  const productFileInputRef = useRef<HTMLInputElement>(null);

  const myProducts = MOCK_PRODUCTS.filter(p => p.affiliateId === affiliate.id || p.affiliateId === 'aff-1');

  const handleProductImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProductImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 flex flex-col md:flex-row items-center gap-6 justify-between shadow-sm">
        <div className="flex items-center gap-6 text-center md:text-left">
          <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-red-500 shadow-lg">
            <img src={affiliate.avatarUrl} className="w-full h-full rounded-full border-4 border-white object-cover" alt={affiliate.name} />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-gray-900">{affiliate.name}</h3>
            <p className="text-sm font-bold text-purple-600">{affiliate.handle}</p>
            <p className="text-xs text-gray-400 max-w-sm">{affiliate.bio}</p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="flex-1 md:flex-none text-[10px] font-black uppercase tracking-widest text-gray-500 bg-gray-50 px-6 py-4 rounded-2xl hover:bg-gray-100 transition-colors"
          >
            Editar Perfil
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex-1 md:flex-none k-gradient text-white px-6 py-4 rounded-2xl font-bold text-xs shadow-lg shadow-purple-100 transition-all active:scale-95"
          >
            + Novo Produto
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Visualizações" value={affiliate.metrics?.views.toLocaleString() || '0'} icon="👁️" trend="+0%" />
        <MetricCard label="Curtidas" value={affiliate.metrics?.likes.toLocaleString() || '0'} icon="❤️" trend="+0%" />
        <MetricCard label="Cliques" value={affiliate.metrics?.clicks.toLocaleString() || '0'} icon="🔗" trend="+0%" />
        <MetricCard label="Ganhos Est." value={affiliate.metrics?.estimatedEarnings || 'R$ 0,00'} icon="💰" trend="R$ 0" isHighlight />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-bold text-gray-900">Suas Recomendações</h3>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{myProducts.length} ativos</span>
        </div>
        
        <div className="masonry-grid">
          {myProducts.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              isLiked={false} 
              isSaved={false} 
              onLike={() => {}} 
              onSave={() => {}} 
              hideAffiliate 
            />
          ))}
        </div>
      </div>

      {isEditModalOpen && (
        <EditProfileModal 
          user={affiliate} 
          onClose={() => setIsEditModalOpen(false)} 
          onSave={onUpdateProfile} 
        />
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-lg w-full space-y-6 shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-gray-900">Adicionar Produto</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-900 font-bold">✕</button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }}>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Foto do Produto (Galeria)</label>
                <div 
                  onClick={() => productFileInputRef.current?.click()}
                  className="w-full h-32 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden"
                >
                  {newProductImage ? (
                    <img src={newProductImage} className="w-full h-full object-cover" alt="Produto" />
                  ) : (
                    <span className="text-gray-400 text-xs font-bold">Clique para selecionar foto</span>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={productFileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleProductImageChange} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Título</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none" placeholder="Ex: Batom Matte K-Beauty" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Descrição</label>
                <textarea className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none h-24 resize-none" placeholder="Descreva as qualidades..." />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Link de Afiliado</label>
                <input type="url" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none" placeholder="https://shopee.com.br/meu-link" />
              </div>

              <button className="w-full k-gradient text-white font-bold py-4 rounded-2xl shadow-lg mt-4 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Publicar Vitrine
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const MetricCard = ({ label, value, icon, trend, isHighlight }: { label: string, value: string, icon: string, trend: string, isHighlight?: boolean }) => (
  <div className={`p-6 rounded-3xl border ${isHighlight ? 'bg-gray-900 border-gray-900 text-white' : 'bg-white border-gray-100 text-gray-900'}`}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-2xl">{icon}</span>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isHighlight ? 'bg-green-500 text-white' : 'bg-green-100 text-green-600'}`}>{trend}</span>
    </div>
    <div className="space-y-0.5">
      <p className={`text-[10px] font-black uppercase tracking-widest ${isHighlight ? 'text-gray-400' : 'text-gray-400'}`}>{label}</p>
      <p className="text-2xl font-black tracking-tight">{value}</p>
    </div>
  </div>
);

export default AffiliateDashboard;
