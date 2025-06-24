
import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { AuthService, User, UserRole } from '@/services/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: UserRole, preferences?: any) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  verifyEmail: (code: string) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<boolean>;
  resetPassword: (token: string, newPassword: string) => Promise<boolean>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const checkAuthStatus = () => {
      const currentUser = AuthService.getCurrentUser();
      setUser(currentUser);
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const user = await AuthService.login(email, password);
      setUser(user);
      
      // Redirect to appropriate dashboard based on user role
      const dashboardUrl = AuthService.getDashboardUrlByRole(user.role);
      navigate(dashboardUrl);
      
      toast.success(`Welcome back, ${user.name}!`);
    } catch (error: any) {
      toast.error(error.message || 'Login failed. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, role: UserRole, preferences?: any) => {
    setIsLoading(true);
    try {
      const user = await AuthService.register(email, password, name, role, preferences);
      setUser(user);
      
      // For a real app, we would redirect to email verification
      // But for demo purposes, we'll go straight to the dashboard
      const dashboardUrl = AuthService.getDashboardUrlByRole(user.role);
      navigate(dashboardUrl);
      
      toast.success('Registration successful!');
    } catch (error: any) {
      toast.error(error.message || 'Registration failed. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
    navigate('/');
    toast.success('You have been logged out.');
  };

  const updateProfile = async (updates: Partial<User>) => {
    setIsLoading(true);
    try {
      const updatedUser = await AuthService.updateProfile(updates);
      setUser(updatedUser);
    } catch (error: any) {
      toast.error(error.message || 'Failed to update profile.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyEmail = async (code: string) => {
    setIsLoading(true);
    try {
      const result = await AuthService.verifyEmail(code);
      if (result && user) {
        // In a real app, we would update the user's email verified status
        toast.success('Email verification successful!');
        
        // Redirect to appropriate dashboard
        const dashboardUrl = AuthService.getDashboardUrlByRole(user.role);
        navigate(dashboardUrl);
      } else {
        toast.error('Invalid verification code.');
      }
      return result;
    } catch (error) {
      toast.error('Email verification failed. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const requestPasswordReset = async (email: string) => {
    try {
      const result = await AuthService.requestPasswordReset(email);
      if (result) {
        toast.success('Password reset link sent to your email.');
      } else {
        toast.error('Email not found.');
      }
      return result;
    } catch (error) {
      toast.error('Failed to request password reset.');
      return false;
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      const result = await AuthService.resetPassword(token, newPassword);
      if (result) {
        toast.success('Password has been reset successfully.');
        navigate('/login');
      } else {
        toast.error('Password reset failed.');
      }
      return result;
    } catch (error) {
      toast.error('Failed to reset password.');
      return false;
    }
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    verifyEmail,
    requestPasswordReset,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
