
import { createContext, useContext } from 'react';
import { AuthContextType } from './types';

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  userProfile: null,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  updateProfile: async () => null,
  updatePassword: async () => false,
  verifyPhone: async () => false,
  requestVerificationCode: async () => false,
});

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
