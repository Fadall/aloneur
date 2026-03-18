
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { remoteDBService } from "@/services/remoteDBService";
import DeliveryInfo from "@/components/DeliveryInfo";
import { MapPin, Navigation, Phone, User, Mail, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DeliveryAddress } from "@/components/cart/DeliveryAddressForm";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const DeliveryTracking = () => {
  const [currentOrder, setCurrentOrder] = useState<any>(null);
  const [orderDetails, setOrderDetails] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress | null>(null);
  const { isAuthenticated, userProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    
    fetchOrderData();
  }, [isAuthenticated, navigate]);

  const fetchOrderData = async () => {
    try {
      if (!userProfile) return;
      
      setIsLoading(true);
      
      // Récupérer les commandes de l'utilisateur
      const orders = await remoteDBService.getUserOrders(userProfile.id);
      
      // Trouver la commande en cours
      const activeOrder = orders.find(order => order.status === 'EN_COURS');
      
      if (activeOrder) {
        // Récupérer les détails de la commande avec les plats
        const details = await remoteDBService.getOrderDetails(activeOrder.id);
        
        // Pour chaque détail, récupérer le plat correspondant
        const detailsWithDishes = await Promise.all(
          details.map(async (detail) => {
            const dish = await remoteDBService.getDish(detail.dish_id);
            return { ...detail, dish };
          })
        );
        
        // Ajouter les détails à la commande
        activeOrder.details = detailsWithDishes;
        
        setCurrentOrder(activeOrder);
        setOrderDetails(detailsWithDishes);
        
        // Récupérer l'adresse de livraison depuis localStorage
        const storedAddress = localStorage.getItem(`order_${activeOrder.id}_address`);
        if (storedAddress) {
          setDeliveryAddress(JSON.parse(storedAddress));
        }
      } else {
        toast({
          title: "Aucune commande en cours",
          description: "Vous n'avez pas de commande en cours de livraison",
        });
      }
      
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching order data:', error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors du chargement de la commande",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8 mt-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 mt-16">
      <h1 className="text-3xl font-bold mb-8">Suivi de livraison</h1>
      
      {currentOrder ? (
        <div className="space-y-8">
          {/* Pass the entire order object with details to DeliveryInfo */}
          <DeliveryInfo order={currentOrder} />
          
          {userProfile && (
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Informations client
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">Nom:</span> {userProfile.first_name} {userProfile.last_name}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">Téléphone:</span> {userProfile.phone}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">Email:</span> {userProfile.email || "Non renseigné"}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Info className="h-4 w-4 text-gray-500" />
                      <span className="font-medium">ID Client:</span> {userProfile.id.substring(0, 8)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {deliveryAddress && (
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Adresse de livraison
                </h2>
                
                {deliveryAddress.useCurrentLocation ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Navigation className="h-4 w-4 text-primary" />
                      <span>Position en temps réel utilisée</span>
                    </div>
                    {deliveryAddress.latitude && deliveryAddress.longitude && (
                      <p className="text-sm text-gray-500">
                        Coordonnées: {deliveryAddress.latitude.toFixed(6)}, {deliveryAddress.longitude.toFixed(6)}
                      </p>
                    )}
                    {deliveryAddress.additionalInfo && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-md">
                        <p className="text-sm font-medium">Informations complémentaires:</p>
                        <p className="text-sm text-gray-600">{deliveryAddress.additionalInfo}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm">
                      <span className="font-medium">Adresse:</span> {deliveryAddress.street}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Ville:</span> {deliveryAddress.city}
                    </p>
                    {deliveryAddress.additionalInfo && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-md">
                        <p className="text-sm font-medium">Informations complémentaires:</p>
                        <p className="text-sm text-gray-600">{deliveryAddress.additionalInfo}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
          
          <div className="flex justify-center">
            <Button 
              variant="outline" 
              onClick={() => navigate("/dishes")}
              className="mr-4"
            >
              Retour au menu
            </Button>
            <Button 
              variant="default" 
              onClick={fetchOrderData}
              className="bg-primary hover:bg-primary/90"
            >
              Actualiser les informations
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-lg text-gray-600">Aucune commande en cours</p>
          <Button
            onClick={() => navigate("/dishes")}
            className="mt-4 px-4 py-2 bg-primary text-white rounded-md"
          >
            Commander maintenant
          </Button>
        </div>
      )}
    </div>
  );
};

export default DeliveryTracking;
