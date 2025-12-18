import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, username: string) => Promise<boolean>;
  logout: () => void;
  getAllUsers: () => User[];
  updateUser: (userId: string, updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Users database - now stores real registered users
let mockUsers: User[] = [
  {
    id: 'admin1',
    email: 'admin@skillforge.com',
    username: 'AdminMaster',
    role: 'admin',
    level: 50,
    xp: 12500,
    completedSkills: ['critical-thinking', 'sql-queries'],
    currentPath: ['prompt-engineering'],
    joinedDate: '2024-01-15',
  },
  {
    id: 'user1',
    email: 'player@gaming.com',
    username: 'SkillHunter',
    role: 'user',
    level: 15,
    xp: 3200,
    completedSkills: ['critical-thinking'],
    currentPath: ['sql-queries'],
    joinedDate: '2024-02-20',
  }
];

// Load users from localStorage on app start
const loadUsers = () => {
  const storedUsers = localStorage.getItem('allUsers');
  if (storedUsers) {
    mockUsers = JSON.parse(storedUsers);
  }
};

// Save users to localStorage
const saveUsers = () => {
  localStorage.setItem('allUsers', JSON.stringify(mockUsers));
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: true,
  });

  useEffect(() => {
    // Load users from storage
    loadUsers();
    
    // Check for stored auth data
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setAuthState({
        isAuthenticated: true,
        user: JSON.parse(storedUser),
        loading: false,
      });
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication
    const user = mockUsers.find(u => u.email === email);
    if (user && password.length >= 6) {
      setAuthState({
        isAuthenticated: true,
        user,
        loading: false,
      });
      localStorage.setItem('user', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const register = async (email: string, password: string, username: string): Promise<boolean> => {
    // Mock registration
    if (password.length >= 6 && email.includes('@')) {
      const newUser: User = {
        id: `user_${Date.now()}`,
        email,
        username,
        role: 'user',
        level: 1,
        xp: 0,
        completedSkills: [],
        currentPath: [],
        joinedDate: new Date().toISOString().split('T')[0],
      };
      
      mockUsers.push(newUser);
      saveUsers(); // Save to localStorage
      setAuthState({
        isAuthenticated: true,
        user: newUser,
        loading: false,
      });
      localStorage.setItem('user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false,
    });
    localStorage.removeItem('user');
  };

  const getAllUsers = () => {
    return mockUsers;
  };

  const updateUser = (userId: string, updates: Partial<User>) => {
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
      saveUsers();
      
      // Update current user if it's the same user
      if (authState.user?.id === userId) {
        const updatedUser = mockUsers[userIndex];
        setAuthState(prev => ({ ...prev, user: updatedUser }));
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
        getAllUsers,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};