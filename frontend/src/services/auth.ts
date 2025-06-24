
import { toast } from "sonner";

export type UserRole = 'reader' | 'publisher' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  preferences?: {
    favoriteGenres?: string[];
    preferredLanguage?: string;
  };
}

// Simulate a backend in localStorage
const STORAGE_KEY = 'bookly-auth';

// Demo users for testing different roles
const demoUsers: Record<string, User> = {
  'reader@bookly.com': {
    id: '1',
    email: 'reader@bookly.com',
    name: 'Demo Reader',
    role: 'reader',
    preferences: {
      favoriteGenres: ['fiction', 'science', 'biography'],
      preferredLanguage: 'en'
    }
  },
  'publisher@bookly.com': {
    id: '2',
    email: 'publisher@bookly.com',
    name: 'Demo Publisher',
    role: 'publisher'
  },
  'admin@bookly.com': {
    id: '3',
    email: 'admin@bookly.com',
    name: 'Demo Admin',
    role: 'admin'
  }
};

export const AuthService = {
  login: async (email: string, password: string): Promise<User> => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Demo login logic
    const lowercaseEmail = email.toLowerCase();
    if (demoUsers[lowercaseEmail] && password.length >= 6) {
      const user = demoUsers[lowercaseEmail];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;
    }
    
    throw new Error('Invalid email or password');
  },
  
  register: async (email: string, password: string, name: string, role: UserRole, preferences?: User['preferences']): Promise<User> => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const lowercaseEmail = email.toLowerCase();
    
    // Check if user already exists
    if (demoUsers[lowercaseEmail]) {
      throw new Error('Email already in use');
    }
    
    // Create new user
    const newUser: User = {
      id: Math.random().toString(36).substring(2, 9),
      email: lowercaseEmail,
      name,
      role,
      preferences
    };
    
    // In a real app, this would be an API call to create a user
    demoUsers[lowercaseEmail] = newUser;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    
    return newUser;
  },
  
  logout: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  },
  
  getCurrentUser: (): User | null => {
    const userData = localStorage.getItem(STORAGE_KEY);
    if (!userData) {
      return null;
    }
    try {
      return JSON.parse(userData);
    } catch (e) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
  },
  
  updateProfile: async (updates: Partial<User>): Promise<User> => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const currentUser = AuthService.getCurrentUser();
    if (!currentUser) {
      throw new Error('No user logged in');
    }
    
    const updatedUser = { ...currentUser, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    toast.success("Profile updated successfully!");
    
    return updatedUser;
  },
  
  verifyEmail: async (code: string): Promise<boolean> => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a demo app, we'll just check if the code is "123456"
    return code === "123456";
  },
  
  requestPasswordReset: async (email: string): Promise<boolean> => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In a demo app, we'll just check if it's a known email
    return Object.keys(demoUsers).includes(email.toLowerCase());
  },
  
  resetPassword: async (resetToken: string, newPassword: string): Promise<boolean> => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a demo app, we'll just assume the token is valid
    return resetToken.length > 0 && newPassword.length >= 6;
  },
  
  getDashboardUrlByRole: (role: UserRole): string => {
    switch (role) {
      case 'reader':
        return '/dashboard/reader';
      case 'publisher':
        return '/dashboard/publisher';
      case 'admin':
        return '/dashboard/admin';
      default:
        return '/';
    }
  }
};
