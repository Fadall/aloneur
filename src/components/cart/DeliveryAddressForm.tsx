
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { MapPin, Navigation } from "lucide-react";

interface DeliveryAddressFormProps {
  onSubmit: (address: DeliveryAddress) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export interface DeliveryAddress {
  street: string;
  city: string;
  additionalInfo: string;
  useCurrentLocation: boolean;
  latitude?: number;
  longitude?: number;
}

const DeliveryAddressForm = ({ onSubmit, onCancel, isLoading }: DeliveryAddressFormProps) => {
  const [address, setAddress] = useState<DeliveryAddress>({
    street: "",
    city: "",
    additionalInfo: "",
    useCurrentLocation: false,
  });
  const [locationLoading, setLocationLoading] = useState(false);

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      setLocationLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setAddress((prev) => ({
            ...prev,
            useCurrentLocation: true,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }));
          setLocationLoading(false);
          
          toast({
            title: "Localisation obtenue",
            description: "Votre position actuelle sera utilisée pour la livraison",
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocationLoading(false);
          
          toast({
            title: "Erreur de localisation",
            description: "Impossible d'obtenir votre position actuelle",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: "Non supporté",
        description: "La géolocalisation n'est pas supportée par votre navigateur",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation basique
    if (!address.useCurrentLocation && (!address.street || !address.city)) {
      toast({
        title: "Informations manquantes",
        description: "Veuillez remplir tous les champs obligatoires ou utiliser votre position actuelle",
        variant: "destructive",
      });
      return;
    }
    
    onSubmit(address);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-4">Adresse de livraison</h3>
          <Button
            type="button"
            variant="outline"
            className="w-full flex items-center justify-center gap-2 mb-4"
            onClick={handleUseCurrentLocation}
            disabled={locationLoading || isLoading}
          >
            {locationLoading ? (
              "Obtention de la position..."
            ) : (
              <>
                <Navigation className="h-4 w-4" />
                Utiliser ma position actuelle
              </>
            )}
          </Button>
          
          {address.useCurrentLocation && address.latitude && address.longitude && (
            <div className="p-3 bg-primary/10 rounded-md border border-primary/20 mb-4">
              <p className="text-sm text-primary font-medium">Position actuelle sera utilisée</p>
              <p className="text-xs text-gray-500">
                Coordonnées: {address.latitude.toFixed(6)}, {address.longitude.toFixed(6)}
              </p>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="street">Adresse</Label>
          <div className="relative">
            <Input
              id="street"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              placeholder="Rue, numéro"
              disabled={address.useCurrentLocation || isLoading}
              className="pl-10"
            />
            <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="city">Ville</Label>
          <Input
            id="city"
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
            placeholder="Ville"
            disabled={address.useCurrentLocation || isLoading}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="additionalInfo">Informations complémentaires (optionnel)</Label>
          <Textarea
            id="additionalInfo"
            value={address.additionalInfo}
            onChange={(e) => setAddress({ ...address, additionalInfo: e.target.value })}
            placeholder="Étage, code porte, instructions pour le livreur..."
            disabled={isLoading}
            rows={3}
          />
        </div>
      </div>
      
      <div className="flex justify-between gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="w-1/2"
        >
          Annuler
        </Button>
        <Button
          type="submit"
          disabled={isLoading || (!address.useCurrentLocation && (!address.street || !address.city))}
          className="w-1/2"
        >
          Confirmer
        </Button>
      </div>
    </form>
  );
};

export default DeliveryAddressForm;
