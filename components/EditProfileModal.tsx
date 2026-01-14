
import React, { useState, useRef } from 'react';
import { User } from '../types';

interface EditProfileModalProps {
  user: User;
  onClose: () => void;
  onSave: (updatedData: Partial<User>) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    handle: user.handle,
    bio: user.bio,
    avatarUrl: user.avatarUrl
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatarUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] p-8 max-w-lg w-full space-y-6 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-black text-gray-900">Editar Perfil</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-900 font-bold">✕</button>
        </div>
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex justify-center mb-6">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="relative group cursor-pointer"
            >
              <img src={formData.avatarUrl} className="w-24 h-24 rounded-full border-4 border-purple-100 object-cover" alt="Preview" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-[10px] font-bold">Trocar Foto</span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Nome</label>
            <input 
              type="text" 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Usuário (@)</label>
            <input 
              type="text" 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none" 
              value={formData.handle}
              onChange={e => setFormData({...formData, handle: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Bio</label>
            <textarea 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-purple-700 font-medium focus:ring-2 focus:ring-purple-500 outline-none h-24 resize-none" 
              value={formData.bio}
              onChange={e => setFormData({...formData, bio: e.target.value})}
            />
          </div>

          <button className="w-full k-gradient text-white font-bold py-4 rounded-2xl shadow-lg mt-4 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Salvar Alterações
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
