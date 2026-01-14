
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isLiked: boolean;
  isSaved: boolean;
  onLike: (id: string) => void;
  onSave: (id: string) => void;
  onAffiliateClick?: (id: string) => void;
  hideAffiliate?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, isLiked, isSaved, onLike, onSave, onAffiliateClick, hideAffiliate 
}) => {
  return (
    <div className="masonry-item group relative overflow-hidden bg-white rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-auto">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => { e.stopPropagation(); onLike(product.id); }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all ${isLiked ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:text-red-500'}`}
          >
            <HeartIcon className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onSave(product.id); }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all ${isSaved ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:text-purple-600'}`}
          >
            <BookmarkIcon className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-bold text-gray-900 leading-tight">{product.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        
        {!hideAffiliate && onAffiliateClick && (
          <button 
            onClick={() => onAffiliateClick(product.affiliateId)}
            className="text-[10px] font-bold text-purple-600 uppercase tracking-wider hover:underline"
          >
            Por: {product.affiliateId === 'aff-1' ? 'Hana Style' : 'Kim Collections'}
          </button>
        )}

        <button 
          onClick={() => window.open(product.affiliateUrl, '_blank')}
          className="w-full mt-2 k-gradient text-white font-bold py-2.5 rounded-2xl text-sm transition-opacity hover:opacity-90 active:scale-95 transform"
        >
          Acessar Site
        </button>
      </div>
    </div>
  );
};

const HeartIcon = ({ className, fill }: { className?: string, fill?: string }) => (
  <svg className={className} fill={fill} viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const BookmarkIcon = ({ className, fill }: { className?: string, fill?: string }) => (
  <svg className={className} fill={fill} viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
  </svg>
);

export default ProductCard;
