
import { User } from '@/services/authService';
import { authService } from '@/services/authService';
import { remoteDBService } from '@/services/remoteDBService';

export const useProfileActions = (
  userProfile: User | null,
  setUserProfile: React.Dispatch<React.SetStateAction<User | null>>,
  logout: () => void
) => {
  
  const updateProfile = async (data: Partial<User>): Promise<User | null> => {
    if (!userProfile) return null;
    
    try {
      // If phone number is updated, we need to update the authentication credentials
      if (data.phone && data.phone !== userProfile.phone) {
        console.log("Updating phone number from", userProfile.phone, "to", data.phone);
        
        // Update using remote service
        const updatedUser = await remoteDBService.updateUser(userProfile.id, data);
        
        // Then update in authService
        const authUpdatedUser = await authService.updateProfile(userProfile.id, data);
        
        if (updatedUser) {
          setUserProfile(updatedUser);
        } else if (authUpdatedUser) {
          setUserProfile(authUpdatedUser);
        }
        
        return updatedUser || authUpdatedUser;
      } else {
        // Standard profile update without phone change
        // Update using remote service
        const updatedUser = await remoteDBService.updateUser(userProfile.id, data);
        
        // Then update in authService
        const authUpdatedUser = await authService.updateProfile(userProfile.id, data);
        
        if (updatedUser) {
          setUserProfile(updatedUser);
        } else if (authUpdatedUser) {
          setUserProfile(authUpdatedUser);
        }
        
        return updatedUser || authUpdatedUser;
      }
    } catch (error) {
      console.error('Update profile error:', error);
      throw error; // Re-throw to allow proper error handling
    }
  };

  const updatePassword = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    if (!userProfile) return false;
    
    try {
      // Check password with the remote service
      const user = await remoteDBService.getUser(userProfile.id);
      
      if (user && user.password === currentPassword) {
        // Update password using remote service
        await remoteDBService.updateUser(userProfile.id, { password: newPassword });
        
        // Update in authService as well
        await authService.updatePassword(userProfile.id, currentPassword, newPassword);
        
        // Déconnecter l'utilisateur automatiquement
        logout();
        return true;
      }
      
      // Fallback to authService
      const authServiceSuccess = await authService.updatePassword(
        userProfile.id,
        currentPassword,
        newPassword
      );
      
      if (authServiceSuccess) {
        logout();
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Update password error:', error);
      throw error; // Re-throw to allow proper error handling
    }
  };
  
  return {
    updateProfile,
    updatePassword
  };
};
