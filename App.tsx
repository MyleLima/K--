
import React, { useState, useEffect } from 'react';
import { UserRole, AppState, User } from './types';
import { MOCK_PRODUCTS, MOCK_AFFILIATES } from './constants';
import Auth from './components/Auth';
import Header from './components/Header';
import Home from './pages/Home';
import BuyerProfile from './pages/BuyerProfile';
import AffiliateDashboard from './pages/AffiliateDashboard';
import AffiliatePublicProfile from './pages/AffiliatePublicProfile';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(() => {
    const savedSession = localStorage.getItem('kei_session');
    return {
      currentUser: savedSession ? JSON.parse(savedSession) : null,
      likedProductIds: [],
      savedProductIds: [],
      followingAffiliateIds: []
    };
  });

  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'dashboard' | 'affiliate-view'>('home');
  const [selectedAffiliateId, setSelectedAffiliateId] = useState<string | null>(null);

  // Sync session with localStorage
  useEffect(() => {
    if (appState.currentUser) {
      localStorage.setItem('kei_session', JSON.stringify(appState.currentUser));
      
      // Update the "database" of users too
      const users = JSON.parse(localStorage.getItem('kei_users') || '[]');
      const updatedUsers = users.map((u: User) => u.id === appState.currentUser?.id ? appState.currentUser : u);
      localStorage.setItem('kei_users', JSON.stringify(updatedUsers));
    } else {
      localStorage.removeItem('kei_session');
    }
  }, [appState.currentUser]);

  const handleLogin = (user: User) => {
    setAppState(prev => ({ ...prev, currentUser: user }));
    setCurrentView('home');
  };

  const handleLogout = () => {
    setAppState(prev => ({ ...prev, currentUser: null }));
    setCurrentView('home');
  };

  const handleUpdateProfile = (updatedData: Partial<User>) => {
    setAppState(prev => {
      if (!prev.currentUser) return prev;
      return {
        ...prev,
        currentUser: { ...prev.currentUser, ...updatedData }
      };
    });
  };

  const toggleLike = (productId: string) => {
    setAppState(prev => {
      const isLiked = prev.likedProductIds.includes(productId);
      return {
        ...prev,
        likedProductIds: isLiked 
          ? prev.likedProductIds.filter(id => id !== productId) 
          : [...prev.likedProductIds, productId]
      };
    });
  };

  const toggleSave = (productId: string) => {
    setAppState(prev => {
      const isSaved = prev.savedProductIds.includes(productId);
      return {
        ...prev,
        savedProductIds: isSaved 
          ? prev.savedProductIds.filter(id => id !== productId) 
          : [...prev.savedProductIds, productId]
      };
    });
  };

  const toggleFollow = (affiliateId: string) => {
    setAppState(prev => {
      const isFollowing = prev.followingAffiliateIds.includes(affiliateId);
      return {
        ...prev,
        followingAffiliateIds: isFollowing
          ? prev.followingAffiliateIds.filter(id => id !== affiliateId)
          : [...prev.followingAffiliateIds, affiliateId]
      };
    });
  };

  const navigateToAffiliate = (id: string) => {
    setSelectedAffiliateId(id);
    setCurrentView('affiliate-view');
  };

  if (!appState.currentUser) {
    return <Auth onAuthSuccess={handleLogin} />;
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Header 
        user={appState.currentUser}
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)} 
        onLogout={handleLogout}
      />
      
      <main className="max-w-7xl mx-auto px-4 pt-4">
        {currentView === 'home' && (
          <Home 
            likedIds={appState.likedProductIds}
            savedIds={appState.savedProductIds}
            onLike={toggleLike}
            onSave={toggleSave}
            onAffiliateClick={navigateToAffiliate}
          />
        )}

        {currentView === 'profile' && appState.currentUser.role === UserRole.BUYER && (
          <BuyerProfile 
            user={appState.currentUser}
            likedIds={appState.likedProductIds}
            savedIds={appState.savedProductIds}
            followingIds={appState.followingAffiliateIds}
            onLike={toggleLike}
            onSave={toggleSave}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentView === 'dashboard' && appState.currentUser.role === UserRole.AFFILIATE && (
          <AffiliateDashboard 
            affiliate={appState.currentUser}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentView === 'affiliate-view' && selectedAffiliateId && (
          <AffiliatePublicProfile 
            affiliateId={selectedAffiliateId}
            isFollowing={appState.followingAffiliateIds.includes(selectedAffiliateId)}
            onFollow={toggleFollow}
            onLike={toggleLike}
            onSave={toggleSave}
            likedIds={appState.likedProductIds}
            savedIds={appState.savedProductIds}
          />
        )}
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center h-16 md:hidden z-50">
        <button 
          onClick={() => setCurrentView('home')}
          className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-[#7C3AED]' : 'text-gray-400'}`}
        >
          <HomeIcon className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        {appState.currentUser.role === UserRole.BUYER ? (
          <button 
            onClick={() => setCurrentView('profile')}
            className={`flex flex-col items-center gap-1 ${currentView === 'profile' ? 'text-[#7C3AED]' : 'text-gray-400'}`}
          >
            <UserIcon className="w-6 h-6" />
            <span className="text-[10px] font-medium">Perfil</span>
          </button>
        ) : (
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center gap-1 ${currentView === 'dashboard' ? 'text-[#7C3AED]' : 'text-gray-400'}`}
          >
            <GridIcon className="w-6 h-6" />
            <span className="text-[10px] font-medium">Painel</span>
          </button>
        )}
      </nav>
    </div>
  );
};

const HomeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const UserIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const GridIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

export default App;
