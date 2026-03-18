
import { MapPin, Clock, Truck, Package, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import OrderItem from "@/components/cart/OrderItem";
import { Separator } from "@/components/ui/separator";

interface DeliveryInfoProps {
  order?: any; // Accepte l'objet commande
}

const DeliveryInfo = ({ order }: DeliveryInfoProps) => {
  const navigate = useNavigate();

  // Calculate estimated delivery time (20-30 minutes from now)
  const now = new Date();
  const minDeliveryTime = new Date(now.getTime() + 20 * 60000);
  const maxDeliveryTime = new Date(now.getTime() + 30 * 60000);

  return (
    <section className="py-8 bg-gray-50 rounded-lg">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-6">
          Suivez votre commande en direct
        </h2>

        {order ? (
          <div className="space-y-8">
            {/* Order Details Card */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Détails de la commande
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      Date: {order.date ? format(new Date(order.date), 'dd/MM/yyyy HH:mm') : 'Aujourd\'hui'}
                    </p>
                    <p className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      Commande N°: {order.id.substring(0, 8)}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      Temps estimé: 20-30 min
                    </p>
                    <p className={`text-sm font-medium flex items-center gap-2 ${
                      order.status === 'EN_COURS' ? 'text-green-600' : 'text-orange-500'
                    }`}>
                      <Truck className="h-4 w-4" />
                      Statut: {order.status === 'EN_COURS' ? 'En cours de livraison' : 'En préparation'}
                    </p>
                  </div>
                </div>

                {order.details && order.details.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-md font-medium mb-3">Articles commandés:</h4>
                    <div className="space-y-4">
                      {order.details.map((detail: any, index: number) => (
                        <div key={index}>
                          {detail.dish && (
                            <OrderItem 
                              id={detail.id} 
                              dish={detail.dish} 
                              quantity={detail.quantity} 
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>{order.details.reduce((total: number, detail: any) => 
                        total + (detail.dish?.price || 0) * detail.quantity, 0).toFixed(2)} €</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Delivery status icons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                  <MapPin className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Localisation en temps réel</h3>
                <p className="text-gray-600">
                  Suivez votre commande sur la carte en temps réel
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Clock className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Estimation précise</h3>
                <p className="text-gray-600">
                  Livraison estimée: {format(minDeliveryTime, 'HH:mm')} - {format(maxDeliveryTime, 'HH:mm')}
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                  <Truck className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Livraison rapide</h3>
                <p className="text-gray-600">
                  Nos livreurs s'engagent à vous livrer dans les meilleurs délais
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Localisation en temps réel</h3>
              <p className="text-gray-600">
                Suivez votre commande sur la carte en temps réel
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Estimation précise</h3>
              <p className="text-gray-600">
                Recevez une estimation précise du temps de livraison
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <Truck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Livraison rapide</h3>
              <p className="text-gray-600">
                Nos livreurs s'engagent à vous livrer dans les meilleurs délais
              </p>
            </div>
          </div>
        )}
        <div className="mt-8 text-center">
          <Button 
            variant="default"
            onClick={() => navigate("/delivery-tracking")}
            className="text-white bg-primary hover:bg-primary/90"
          >
            Actualiser le suivi
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DeliveryInfo;
