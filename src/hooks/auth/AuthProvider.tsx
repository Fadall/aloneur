
import { AuthProviderProps } from './types';
import AuthContext from './AuthContext';
import { useAuthState } from './useAuthState';
import { useAuthActions } from './useAuthActions';
import { useProfileActions } from './useProfileActions';

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { 
    isAuthenticated, 
    setIsAuthenticated, 
    userProfile, 
    setUserProfile 
  } = useAuthState();
  
  const { login, register, logout, verifyPhone, requestVerificationCode } = useAuthActions(
    setIsAuthenticated,
    setUserProfile
  );
  
  const { updateProfile, updatePassword } = useProfileActions(
    userProfile,
    setUserProfile,
    logout
  );

  return (
    <AuthContext.Provider 
      value={{ 
        isAuthenticated, 
        userProfile, 
        login, 
        register, 
        logout,
        updateProfile,
        updatePassword,
        verifyPhone,
        requestVerificationCode
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
