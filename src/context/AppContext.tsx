import React, { createContext, useContext, useState } from 'react';

export interface NewsItem {
  id: number;
  title: string;
  content: string;
  author: string;
}

export interface User {
  email: string;
  name: string;
  avatar: string;
  bio: string;
  isAdmin: boolean;
}

interface AppContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, pass: string, avatar: string, bio: string) => void;
  updateProfile: (name: string, avatar: string, bio: string) => void;
  logout: () => void;
  news: NewsItem[];
  addNews: (title: string, content: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<{name: string, email: string, pass: string, avatar: string, bio: string}[]>([
    { 
      name: 'Admin J BDS', 
      email: 'admin@jbds.com', 
      pass: '123456', 
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', 
      bio: 'Desarrollador principal y creador de la plataforma J BDS.' 
    }
  ]);

  const [user, setUser] = useState<User | null>({
    name: 'Admin J BDS',
    email: 'admin@jbds.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    bio: 'Desarrollador principal y creador de la plataforma J BDS.',
    isAdmin: true
  });

  const [news, setNews] = useState<NewsItem[]>([
    { id: 1, title: '¡Bienvenidos a J BDS!', content: 'Iniciamos nuestra nueva plataforma con diseño glassmorphism.', author: 'Admin J BDS' },
    { id: 2, title: 'Nueva actualización', content: 'Pronto añadiremos los logos oficiales del proyecto.', author: 'Admin J BDS' }
  ]);

  const login = (email: string, pass: string): boolean => {
    if (email === 'admin@jbds.com' && pass === '123456') {
      setUser({ 
        name: 'Admin J BDS', 
        email, 
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', 
        bio: 'Desarrollador principal y creador de la plataforma J BDS.',
        isAdmin: true 
      });
      return true;
    }

    const found = users.find(u => u.email === email && u.pass === pass);
    if (found) {
      setUser({ 
        name: found.name, 
        email: found.email, 
        avatar: found.avatar, 
        bio: found.bio, 
        isAdmin: false 
      });
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, pass: string, avatar: string, bio: string) => {
    const defaultAvatar = avatar.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150';
    const newUser = { name, email, pass, avatar: defaultAvatar, bio: bio || 'Miembro de la comunidad J BDS.' };
    setUsers([...users, newUser]);
    setUser({ name, email, avatar: defaultAvatar, bio: newUser.bio, isAdmin: false });
  };

  const updateProfile = (name: string, avatar: string, bio: string) => {
    if (!user) return;
    const updatedUser = { ...user, name, avatar, bio };
    setUser(updatedUser);
    // Actualizar también en la lista de usuarios simulados
    setUsers(users.map(u => u.email === user.email ? { ...u, name, avatar, bio } : u));
  };

  const logout = () => {
    setUser(null);
  };

  const addNews = (title: string, content: string) => {
    const newItem: NewsItem = {
      id: Date.now(),
      title,
      content,
      author: user?.name || 'Anónimo'
    };
    setNews([newItem, ...news]);
  };

  return (
    <AppContext.Provider value={{ user, login, register, updateProfile, logout, news, addNews }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp debe usarse dentro de un AppProvider');
  return context;
};