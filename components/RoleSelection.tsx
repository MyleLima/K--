
import React from 'react';
import { UserRole } from '../types';

interface RoleSelectionProps {
  onSelect: (role: UserRole) => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 k-gradient">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="space-y-2">
          <h1 className="text-6xl font-black text-gray-900 tracking-tighter">
            K-<span className="k-text-gradient">이</span>
          </h1>
          <p className="text-gray-500 font-medium">Sua vitrine de estilo coreano</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onSelect(UserRole.BUYER)}
            className="w-full flex items-center justify-between p-6 rounded-2xl border-2 border-purple-100 bg-purple-50 hover:border-purple-500 hover:bg-purple-100 transition-all group"
          >
            <div className="text-left">
              <span className="block text-xl font-bold text-gray-900">Sou comprador</span>
              <span className="block text-sm text-gray-500">Quero descobrir produtos incríveis</span>
            </div>
            <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">👤</div>
          </button>

          <button
            onClick={() => onSelect(UserRole.AFFILIATE)}
            className="w-full flex items-center justify-between p-6 rounded-2xl border-2 border-red-100 bg-red-50 hover:border-red-500 hover:bg-red-100 transition-all group"
          >
            <div className="text-left">
              <span className="block text-xl font-bold text-gray-900">Sou afiliado</span>
              <span className="block text-sm text-gray-500">Quero recomendar e lucrar</span>
            </div>
            <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">🎯</div>
          </button>
        </div>

        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
          Explore a cultura coreana conosco
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
