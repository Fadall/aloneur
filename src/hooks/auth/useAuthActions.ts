
import { useState } from 'react';
import { User } from '@/services/authService';
import { authService } from '@/services/authService';
import { remoteDBService } from '@/services/remoteDBService';

export const useAuthActions = (
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>,
  setUserProfile: React.Dispatch<React.SetStateAction<User | null>>
) => {
  
  // Fonction pour valider le format du numéro de téléphone
  const isValidPhoneNumber = (phone: string): boolean => {
    // Vérifier que le téléphone contient exactement 9 chiffres
    return /^\d{9}$/.test(phone);
  };
  
  const requestVerificationCode = async (phone: string): Promise<boolean> => {
    if (!isValidPhoneNumber(phone)) {
      console.error('Format de téléphone invalide');
      return false;
    }
    
    try {
      // Dans un environnement réel, cela enverrait un SMS avec un code
      // Pour notre simulation, nous utilisons le service d'authentification
      const result = await remoteDBService.requestVerificationCode(phone);
      return result;
    } catch (error) {
      console.error('Erreur lors de la demande de code:', error);
      return false;
    }
  };
  
  const verifyPhone = async (phone: string, code: string): Promise<boolean> => {
    try {
      // Vérifier le code avec le service distant
      const result = await remoteDBService.verifyPhoneCode(phone, code);
      return result;
    } catch (error) {
      console.error('Erreur lors de la vérification du téléphone:', error);
      return false;
    }
  };
  
  const login = async (phone: string, password: string): Promise<boolean> => {
    if (!isValidPhoneNumber(phone)) {
      console.error('Format de téléphone invalide');
      return false;
    }
    
    try {
      // Vérifier d'abord si le téléphone a été vérifié
      const isVerified = await remoteDBService.isPhoneVerified(phone);
      
      if (!isVerified) {
        console.error('Ce numéro de téléphone n\'a pas été vérifié');
        return false;
      }
      
      // Continuer avec le processus de connexion normal
      const result = await remoteDBService.login(phone, password);
      if (result) {
        sessionStorage.setItem('auth_token', result.token);
        setIsAuthenticated(true);
        setUserProfile(result.user);
        return true;
      }
      
      // Fallback to authService
      const authResult = await authService.login(phone, password);
      if (!authResult) return false;
      
      sessionStorage.setItem('auth_token', authResult.token);
      setIsAuthenticated(true);
      setUserProfile(authResult.user);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (userData: { 
    first_name: string;
    last_name: string;
    phone: string;
    password: string;
  }): Promise<boolean> => {
    if (!isValidPhoneNumber(userData.phone)) {
      console.error('Format de téléphone invalide');
      return false;
    }
    
    try {
      // Vérifier d'abord si le téléphone existe déjà
      const phoneExists = await remoteDBService.checkPhoneExists(userData.phone);
      
      if (phoneExists) {
        console.error('Ce numéro de téléphone est déjà utilisé');
        return false;
      }
      
      // Utiliser le service distant pour l'inscription
      const result = await remoteDBService.register(userData);
      if (!result) return false;
      
      // Ensuite enregistrer dans authService (mémoire)
      await authService.register(userData);
      
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = () => {
    sessionStorage.removeItem('auth_token');
    setIsAuthenticated(false);
    setUserProfile(null);
  };
  
  return {
    login,
    register,
    logout,
    verifyPhone,
    requestVerificationCode
  };
};
