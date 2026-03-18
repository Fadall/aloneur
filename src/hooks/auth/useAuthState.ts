
import { useState, useEffect } from 'react';
import { User } from '@/services/authService';
import { authService } from '@/services/authService';
import { remoteDBService } from '@/services/remoteDBService';

export const useAuthState = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<User | null>(null);

  // Vérifier l'authentification au démarrage avec priorité à sessionStorage
  useEffect(() => {
    const checkAuthentication = async () => {
      // Vérifier d'abord dans sessionStorage (session en cours)
      const token = sessionStorage.getItem('auth_token');
      if (token) {
        try {
          // Utiliser le service distant pour vérifier l'authentification
          const user = await remoteDBService.verifyToken(token);
          if (user) {
            setIsAuthenticated(true);
            setUserProfile(user);
            return;
          }
          
          // Fallback to authService
          const authUser = await authService.verifyToken(token);
          if (authUser) {
            setIsAuthenticated(true);
            setUserProfile(authUser);
          } else {
            // Token invalide
            sessionStorage.removeItem('auth_token');
            setIsAuthenticated(false);
            setUserProfile(null);
          }
        } catch (error) {
          console.error("Authentication verification error:", error);
          sessionStorage.removeItem('auth_token');
          setIsAuthenticated(false);
          setUserProfile(null);
        }
      }
    };

    checkAuthentication();
  }, []);
  
  return {
    isAuthenticated,
    setIsAuthenticated,
    userProfile,
    setUserProfile
  };
};
