
import { User } from '@/services/authService';

export interface AuthContextType {
  isAuthenticated: boolean;
  userProfile: User | null;
  login: (phone: string, password: string) => Promise<boolean>;
  register: (userData: { 
    first_name: string; 
    last_name: string; 
    phone: string; 
    password: string 
  }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<User | null>;
  updatePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  verifyPhone: (phone: string, code: string) => Promise<boolean>;
  requestVerificationCode: (phone: string) => Promise<boolean>;
}

export interface AuthProviderProps {
  children: React.ReactNode;
}
