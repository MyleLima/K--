
import React from 'react';
import { UserRole, User } from '../types';

interface HeaderProps {
  user: User;
  currentView: string;
  onNavigate: (view: 'home' | 'profile' | 'dashboard' | 'affiliate-view') => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, currentView, onNavigate, onLogout }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          onClick={() => onNavigate('home')} 
          className="cursor-pointer text-2xl font-black tracking-tighter text-gray-900"
        >
          K-<span className="k-text-gradient">이</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('home')}
            className={`font-semibold text-sm transition-colors ${currentView === 'home' ? 'text-purple-600' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Explorar
          </button>
          
          {user.role === UserRole.BUYER ? (
            <button 
              onClick={() => onNavigate('profile')}
              className={`font-semibold text-sm transition-colors ${currentView === 'profile' ? 'text-purple-600' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Meu Perfil
            </button>
          ) : (
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`font-semibold text-sm transition-colors ${currentView === 'dashboard' ? 'text-purple-600' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Dashboard
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={onLogout}
            className="text-[10px] bg-gray-100 text-gray-500 font-bold px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors uppercase tracking-tight"
          >
            Sair ({user.role === UserRole.BUYER ? '👤' : '🎯'})
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-red-500 p-0.5 cursor-pointer" onClick={() => onNavigate(user.role === UserRole.BUYER ? 'profile' : 'dashboard')}>
            <img 
              src={user.avatarUrl} 
              className="w-full h-full rounded-full border-2 border-white object-cover" 
              alt="Avatar" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
