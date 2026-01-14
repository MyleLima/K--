
import React, { useState } from 'react';
import { UserRole, User } from '../types';

interface AuthProps {
  onAuthSuccess: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    handle: '',
    password: '',
    role: UserRole.BUYER
  });

  const getUsers = (): User[] => JSON.parse(localStorage.getItem('kei_users') || '[]');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getUsers();

    if (isRegistering) {
      if (users.find(u => u.handle === formData.handle)) {
        setError('Este usuário já existe!');
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        handle: formData.handle.startsWith('@') ? formData.handle : `@${formData.handle}`,
        password: formData.password,
        role: formData.role,
        bio: 'Início de uma jornada K-Style ✨',
        avatarUrl: `https://picsum.photos/seed/${formData.handle}/200/200`,
        metrics: formData.role === UserRole.AFFILIATE ? {
          views: 0,
          likes: 0,
          clicks: 0,
          estimatedEarnings: 'R$ 0,00'
        } : undefined
      };

      localStorage.setItem('kei_users', JSON.stringify([...users, newUser]));
      onAuthSuccess(newUser);
    } else {
      const user = users.find(u => u.handle === formData.handle && u.password === formData.password);
      if (user) {
        onAuthSuccess(user);
      } else {
        setError('Usuário ou senha incorretos.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 k-gradient">
      <div className="bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter">
            K-<span className="k-text-gradient">이</span>
          </h1>
          <p className="text-gray-500 font-medium">
            {isRegistering ? 'Crie sua conta no universo coreano' : 'Bem-vindo de volta!'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs font-bold text-center animate-bounce">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nome Completo</label>
              <input 
                required
                type="text" 
                placeholder="Ex: Maria Silva"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Usuário</label>
            <input 
              required
              type="text" 
              placeholder="@seu_usuario"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              value={formData.handle}
              onChange={e => setFormData({...formData, handle: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Senha</label>
            <input 
              required
              type="password" 
              placeholder="••••••••"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {isRegistering && (
            <div className="space-y-2 pt-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Você é...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: UserRole.BUYER})}
                  className={`p-3 rounded-2xl text-xs font-bold transition-all border-2 ${formData.role === UserRole.BUYER ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
                >
                  Comprador
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: UserRole.AFFILIATE})}
                  className={`p-3 rounded-2xl text-xs font-bold transition-all border-2 ${formData.role === UserRole.AFFILIATE ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
                >
                  Afiliado
                </button>
              </div>
            </div>
          )}

          <button className="w-full k-gradient text-white font-bold py-4 rounded-2xl shadow-xl shadow-purple-100 hover:scale-[1.02] active:scale-[0.98] transition-all mt-4">
            {isRegistering ? 'Criar Conta' : 'Entrar na Plataforma'}
          </button>
        </form>

        <div className="text-center">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-xs font-bold text-gray-400 hover:text-purple-600 transition-colors"
          >
            {isRegistering ? 'Já tem conta? Faça Login' : 'Ainda não tem conta? Cadastre-se'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
