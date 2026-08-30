import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Agent } from '../types';
import { mockAgents } from '../data/mockProperties';

interface AuthContextType {
  user: User | null;
  login: (email: string, role?: 'buyer' | 'agent') => Promise<void>;
  register: (name: string, email: string, role: 'buyer' | 'agent', phone?: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  switchDemoUser: (role: 'buyer' | 'agent') => void;
  isAuthModalOpen: boolean;
  openAuthModal: (initialTab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  authModalTab: 'login' | 'register';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_BUYER: User = {
  id: 'user-buyer-1',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  phone: '+1 (555) 345-6789',
  role: 'buyer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  savedFavorites: ['prop-1', 'prop-3']
};

const DEMO_AGENT: User = {
  id: 'agent-1',
  name: 'Sarah Jenkins',
  email: 'sarah.jenkins@estatehub.com',
  phone: '+1 (555) 234-8901',
  role: 'agent',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  savedFavorites: ['prop-1'],
  agentProfile: mockAgents[0]
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('estatehub_user');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return DEMO_BUYER;
        }
      }
    }
    return DEMO_BUYER;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');

  useEffect(() => {
    if (user) {
      localStorage.setItem('estatehub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('estatehub_user');
    }
  }, [user]);

  const login = async (email: string, role: 'buyer' | 'agent' = 'buyer') => {
    // Check if matching agent
    const matchingAgent = mockAgents.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (matchingAgent || role === 'agent') {
      const agentObj = matchingAgent || mockAgents[0];
      const loggedUser: User = {
        id: agentObj.id,
        name: agentObj.name,
        email: agentObj.email,
        phone: agentObj.phone,
        role: 'agent',
        avatar: agentObj.avatar,
        savedFavorites: [],
        agentProfile: agentObj
      };
      setUser(loggedUser);
    } else {
      const loggedUser: User = {
        id: 'user-' + Date.now(),
        name: email.split('@')[0].replace('.', ' '),
        email,
        role: 'buyer',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        savedFavorites: ['prop-1']
      };
      setUser(loggedUser);
    }
    setIsAuthModalOpen(false);
  };

  const register = async (name: string, email: string, role: 'buyer' | 'agent', phone?: string) => {
    let agentProfile: Agent | undefined = undefined;
    if (role === 'agent') {
      agentProfile = {
        id: 'agent-' + Date.now(),
        name,
        email,
        phone: phone || '+1 (555) 000-0000',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
        rating: 5.0,
        reviewCount: 1,
        agency: 'EstateHub Premier Realty',
        experienceYears: 1,
        activeListingsCount: 0,
        bio: `Licensed real estate agent specializing in residential properties.`,
        verified: true
      };
    }

    const newUser: User = {
      id: role === 'agent' ? agentProfile!.id : 'user-' + Date.now(),
      name,
      email,
      phone,
      role,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      savedFavorites: [],
      agentProfile
    };

    setUser(newUser);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    setUser(prev => (prev ? { ...prev, ...data } : null));
  };

  const switchDemoUser = (role: 'buyer' | 'agent') => {
    if (role === 'buyer') {
      setUser(DEMO_BUYER);
    } else {
      setUser(DEMO_AGENT);
    }
  };

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        switchDemoUser,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalTab
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
