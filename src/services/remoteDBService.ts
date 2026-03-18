
import { 
  User, 
  Dish, 
  CartItem, 
  Order, 
  OrderDetail, 
  Favorite 
} from './indexedDBService';

// URL du serveur distant
const API_URL = 'https://api.example.com';

// Simuler un délai de réseau
const simulateNetworkDelay = async () => {
  return new Promise((resolve) => setTimeout(resolve, 300));
};

// Classe pour gérer la connexion et la synchronisation avec le serveur distant
export class RemoteDBService {
  private static instance: RemoteDBService;
  private token: string | null = null;
  private syncInterval: number | null = null;

  private constructor() {
    // Initialisation du service avec support pour les restrictions de cookies modernes
    this.token = this.getStoredToken();
    this.startSync();
  }

  private getStoredToken(): string | null {
    try {
      // Privilégier sessionStorage pour éviter les problèmes de cookies tiers
      return sessionStorage.getItem('auth_token');
    } catch (error) {
      console.error('Error accessing storage:', error);
      return null;
    }
  }

  public static getInstance(): RemoteDBService {
    if (!RemoteDBService.instance) {
      RemoteDBService.instance = new RemoteDBService();
    }
    return RemoteDBService.instance;
  }

  // Démarrer la synchronisation périodique
  private startSync(): void {
    if (this.token && !this.syncInterval) {
      this.syncInterval = window.setInterval(() => {
        this.synchronizeData().catch(console.error);
      }, 60000); // Synchroniser toutes les minutes
    }
  }

  // Arrêter la synchronisation
  private stopSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }

  // Définir le token d'authentification avec gestion des SameSite cookies
  public setToken(token: string | null): void {
    this.token = token;
    if (token) {
      try {
        // Utiliser uniquement sessionStorage pour éviter les problèmes de cookies tiers
        sessionStorage.setItem('auth_token', token);
        this.startSync();
      } catch (error) {
        console.error('Error storing token:', error);
      }
    } else {
      try {
        sessionStorage.removeItem('auth_token');
        this.stopSync();
      } catch (error) {
        console.error('Error removing token:', error);
      }
    }
  }

  // Synchroniser les données avec le serveur en tenant compte des restrictions de cookies
  private async synchronizeData(): Promise<void> {
    if (!this.token) return;
    
    try {
      console.log('Synchronisation des données avec le serveur distant...');
      
      // Configuration pour les requêtes cross-origin avec SameSite=None; Secure
      const headers = {
        ...this.getAuthHeaders(),
        'Content-Type': 'application/json',
      };
      
      // Dans l'implémentation réelle, utilisez fetch avec credentials: 'include'
      // const response = await fetch(`${API_URL}/sync`, {
      //   method: 'POST',
      //   headers: headers,
      //   credentials: 'include', // Important pour envoyer les cookies avec les requêtes cross-origin
      //   body: JSON.stringify({
      //     lastSyncTimestamp: localStorage.getItem('lastSyncTimestamp') || 0
      //   })
      // });
      
      // Pour l'exemple, nous simulons juste le délai réseau
      await simulateNetworkDelay();
      
      // Enregistrer l'horodatage de la dernière synchronisation
      // localStorage.setItem('lastSyncTimestamp', Date.now().toString());
      
      console.log('Synchronisation terminée');
    } catch (error) {
      console.error('Erreur lors de la synchronisation:', error);
    }
  }

  // Nouvelles méthodes pour la vérification du téléphone et le code de vérification
  
  // Vérifier si un numéro de téléphone existe déjà
  public async checkPhoneExists(phone: string): Promise<boolean> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/users/phone-exists/${phone}`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      const user = await indexedDBService.getUserByPhone(phone);
      return user !== null;
    } catch (error) {
      console.error('Error checking if phone exists:', error);
      return false;
    }
  }
  
  // Demander un code de vérification pour un numéro de téléphone
  public async requestVerificationCode(phone: string): Promise<boolean> {
    await simulateNetworkDelay();
    
    try {
      // Dans une implémentation réelle, un SMS serait envoyé ici
      // const response = await fetch(`${API_URL}/auth/request-verification`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ phone })
      // });
      // return response.ok;
      
      // Pour la simulation, stocker un code de vérification (123456) pour ce téléphone
      const verificationData = JSON.parse(localStorage.getItem('verification_codes') || '{}');
      verificationData[phone] = '123456';
      localStorage.setItem('verification_codes', JSON.stringify(verificationData));
      
      return true;
    } catch (error) {
      console.error('Error requesting verification code:', error);
      return false;
    }
  }
  
  // Vérifier un code pour un numéro de téléphone
  public async verifyPhoneCode(phone: string, code: string): Promise<boolean> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // const response = await fetch(`${API_URL}/auth/verify-phone`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ phone, code })
      // });
      // return response.ok;
      
      // Pour la simulation, vérifier le code stocké
      const verificationData = JSON.parse(localStorage.getItem('verification_codes') || '{}');
      const storedCode = verificationData[phone];
      
      if (storedCode && storedCode === code) {
        // Marquer ce téléphone comme vérifié
        const verifiedPhones = JSON.parse(localStorage.getItem('verified_phones') || '[]');
        if (!verifiedPhones.includes(phone)) {
          verifiedPhones.push(phone);
          localStorage.setItem('verified_phones', JSON.stringify(verifiedPhones));
        }
        
        // Supprimer le code de vérification utilisé
        delete verificationData[phone];
        localStorage.setItem('verification_codes', JSON.stringify(verificationData));
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error verifying phone code:', error);
      return false;
    }
  }
  
  // Vérifier si un numéro de téléphone a été vérifié
  public async isPhoneVerified(phone: string): Promise<boolean> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/auth/is-phone-verified/${phone}`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      // Pour la simulation, vérifier dans le localStorage
      const verifiedPhones = JSON.parse(localStorage.getItem('verified_phones') || '[]');
      return verifiedPhones.includes(phone);
    } catch (error) {
      console.error('Error checking if phone is verified:', error);
      return false;
    }
  }

  // API de service pour les utilisateurs
  public async getUser(id: string): Promise<User | null> {
    await simulateNetworkDelay();
    
    try {
      // Dans une implémentation réelle avec fetch:
      // const response = await fetch(`${API_URL}/users/${id}`, {
      //   headers: this.getAuthHeaders(),
      //   credentials: 'include' // Important pour les requêtes cross-origin
      // });
      // return await response.json();
      
      return await indexedDBService.getUser(id);
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  }

  public async getUserByPhone(phone: string): Promise<User | null> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/users/phone/${phone}`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getUserByPhone(phone);
    } catch (error) {
      console.error('Error fetching user by phone:', error);
      return null;
    }
  }

  public async createUser(userData: Omit<User, 'id'>): Promise<User> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // const response = await fetch(`${API_URL}/users`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify(userData)
      // });
      // return await response.json();
      
      return await indexedDBService.createUser(userData);
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  public async updateUser(id: string, userData: Partial<User>): Promise<User | null> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API PUT
      // const response = await fetch(`${API_URL}/users/${id}`, {
      //   method: 'PUT',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify(userData)
      // });
      // return await response.json();
      
      return await indexedDBService.updateUser(id, userData);
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  }

  // API pour les plats
  public async getDishes(): Promise<Dish[]> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/dishes`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getDishes();
    } catch (error) {
      console.error('Error fetching dishes:', error);
      return [];
    }
  }

  public async getDish(id: string): Promise<Dish | null> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/dishes/${id}`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getDish(id);
    } catch (error) {
      console.error('Error fetching dish:', error);
      return null;
    }
  }

  // API pour le panier
  public async addToCart(userId: string, dishId: string, quantity: number): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // await fetch(`${API_URL}/cart`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify({ userId, dishId, quantity })
      // });
      
      await indexedDBService.addToCart(userId, dishId, quantity);
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  }

  public async getCart(userId: string): Promise<{ id: string; dish: Dish; quantity: number }[]> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/cart/${userId}`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getCart(userId);
    } catch (error) {
      console.error('Error fetching cart:', error);
      return [];
    }
  }

  public async updateCartItem(itemId: string, quantity: number): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API PUT
      // await fetch(`${API_URL}/cart/item/${itemId}`, {
      //   method: 'PUT',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify({ quantity })
      // });
      
      await indexedDBService.updateCartItem(itemId, quantity);
    } catch (error) {
      console.error('Error updating cart item:', error);
      throw error;
    }
  }

  public async removeFromCart(itemId: string): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API DELETE
      // await fetch(`${API_URL}/cart/item/${itemId}`, {
      //   method: 'DELETE',
      //   headers: this.getAuthHeaders()
      // });
      
      await indexedDBService.removeFromCart(itemId);
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  }

  public async clearCart(userId: string): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API DELETE
      // await fetch(`${API_URL}/cart/${userId}`, {
      //   method: 'DELETE',
      //   headers: this.getAuthHeaders()
      // });
      
      await indexedDBService.clearCart(userId);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }

  // API pour les commandes
  public async createOrder(userId: string, status = 'EN_ATTENTE'): Promise<string> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // const response = await fetch(`${API_URL}/orders`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify({ userId, status })
      // });
      // const data = await response.json();
      // return data.id;
      
      return await indexedDBService.createOrder(userId, status);
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  public async addOrderDetail(orderId: string, dishId: string, quantity: number): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // await fetch(`${API_URL}/orders/${orderId}/details`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify({ dishId, quantity })
      // });
      
      await indexedDBService.addOrderDetail(orderId, dishId, quantity);
    } catch (error) {
      console.error('Error adding order detail:', error);
      throw error;
    }
  }

  public async getOrderDetails(orderId: string): Promise<OrderDetail[]> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/orders/${orderId}/details`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getOrderDetails(orderId);
    } catch (error) {
      console.error('Error fetching order details:', error);
      return [];
    }
  }

  public async getUserOrders(userId: string): Promise<Order[]> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/users/${userId}/orders`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getUserOrders(userId);
    } catch (error) {
      console.error('Error fetching user orders:', error);
      return [];
    }
  }

  // API pour les favoris
  public async addFavorite(userId: string, dishId: string): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // await fetch(`${API_URL}/favorites`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     ...this.getAuthHeaders()
      //   },
      //   body: JSON.stringify({ userId, dishId })
      // });
      
      await indexedDBService.addFavorite(userId, dishId);
    } catch (error) {
      console.error('Error adding favorite:', error);
      throw error;
    }
  }

  public async removeFavorite(userId: string, dishId: string): Promise<void> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API DELETE
      // await fetch(`${API_URL}/favorites/${userId}/${dishId}`, {
      //   method: 'DELETE',
      //   headers: this.getAuthHeaders()
      // });
      
      await indexedDBService.removeFavorite(userId, dishId);
    } catch (error) {
      console.error('Error removing favorite:', error);
      throw error;
    }
  }

  public async getUserFavorites(userId: string): Promise<Dish[]> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API
      // const response = await fetch(`${API_URL}/users/${userId}/favorites`, {
      //   headers: this.getAuthHeaders()
      // });
      // return await response.json();
      
      return await indexedDBService.getUserFavorites(userId);
    } catch (error) {
      console.error('Error fetching user favorites:', error);
      return [];
    }
  }

  // API pour l'authentification
  public async login(phone: string, password: string): Promise<{ token: string; user: User } | null> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // const response = await fetch(`${API_URL}/auth/login`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({ phone, password })
      // });
      // const data = await response.json();
      // this.setToken(data.token);
      // return data;
      
      const result = await indexedDBService.login(phone, password);
      if (result) {
        this.setToken(result.token);
      }
      return result;
    } catch (error) {
      console.error('Error logging in:', error);
      return null;
    }
  }

  public async register(userData: { 
    first_name: string; 
    last_name: string; 
    phone: string; 
    password: string 
  }): Promise<boolean> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // const response = await fetch(`${API_URL}/auth/register`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify(userData)
      // });
      // return response.ok;
      
      return await indexedDBService.register(userData);
    } catch (error) {
      console.error('Error registering:', error);
      return false;
    }
  }

  public async verifyToken(token: string): Promise<User | null> {
    await simulateNetworkDelay();
    
    try {
      // Simulation d'appel API POST
      // const response = await fetch(`${API_URL}/auth/verify`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({ token })
      // });
      // return await response.json();
      
      return await indexedDBService.verifyToken(token);
    } catch (error) {
      console.error('Error verifying token:', error);
      return null;
    }
  }

  // Utilitaire pour les en-têtes d'authentification avec support SameSite=None; Secure
  private getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }
}

// Importation du service IndexedDB pour la solution de secours
import { indexedDBService } from './indexedDBService';

// Créer un singleton pour l'exportation
export const remoteDBService = RemoteDBService.getInstance();
