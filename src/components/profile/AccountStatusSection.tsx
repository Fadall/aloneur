
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export const AccountStatusSection = () => {
  const { userProfile, isAuthenticated } = useAuth();
  
  // Calculer le pourcentage de complétion du profil
  const calculateProfileCompletion = () => {
    if (!userProfile) return 0;
    
    let total = 5; // Nombre total de champs à remplir
    let completed = 0;
    
    if (userProfile.first_name) completed++;
    if (userProfile.last_name) completed++;
    if (userProfile.phone) completed++;
    if (userProfile.image_url) completed++;
    
    // Vérifier si le téléphone est vérifié
    const verifiedPhones = JSON.parse(localStorage.getItem('verified_phones') || '[]');
    if (userProfile.phone && verifiedPhones.includes(userProfile.phone)) completed++;
    
    return Math.round((completed / total) * 100);
  };
  
  const profileCompletion = calculateProfileCompletion();
  
  // Calculer la date d'inscription (à partir du localStorage pour la démo)
  const getAccountCreationDate = () => {
    try {
      if (!userProfile) return "Inconnu";
      
      // Dans une application réelle, cette date proviendrait de la base de données
      // Pour cette démo, nous utilisons la date actuelle avec un décalage aléatoire
      const mockCreationDate = new Date();
      mockCreationDate.setMonth(mockCreationDate.getMonth() - 3);
      
      return format(mockCreationDate, 'MMMM yyyy', { locale: fr });
    } catch (error) {
      return "Inconnu";
    }
  };
  
  // Obtenir la date de dernière connexion
  const getLastLoginDate = () => {
    try {
      // Dans une application réelle, cette date serait stockée lors de la connexion
      const lastLogin = localStorage.getItem('last_login_date');
      if (lastLogin) {
        return format(new Date(lastLogin), 'dd MMMM yyyy', { locale: fr });
      }
      
      // Si pas de date stockée, utiliser "Aujourd'hui"
      return "Aujourd'hui";
    } catch (error) {
      return "Aujourd'hui";
    }
  };
  
  // Déterminer les informations manquantes
  const getMissingInfo = () => {
    if (!userProfile) return ["Toutes les informations"];
    
    const missing = [];
    
    if (!userProfile.image_url) missing.push("Photo de profil");
    
    // Vérifier si le téléphone est vérifié
    const verifiedPhones = JSON.parse(localStorage.getItem('verified_phones') || '[]');
    if (!userProfile.phone || !verifiedPhones.includes(userProfile.phone)) {
      missing.push("Numéro de téléphone vérifié");
    }
    
    return missing.length > 0 ? missing : ["Profil complet"];
  };
  
  // Stocker la date de dernière connexion
  if (isAuthenticated && userProfile) {
    localStorage.setItem('last_login_date', new Date().toISOString());
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">Statut du compte</h2>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>État actuel</span>
            <Badge>{isAuthenticated ? "Actif" : "Inactif"}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Complétude du profil</span>
              <span className="text-sm text-muted-foreground">{profileCompletion}%</span>
            </div>
            <Progress value={profileCompletion} className="h-2" />
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Informations manquantes :</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground">
              {getMissingInfo().map((info, index) => (
                <li key={index}>{info}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4">
            <h4 className="font-medium mb-2">Statistiques du compte</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Membre depuis</p>
                <p className="font-medium">{getAccountCreationDate()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Dernière connexion</p>
                <p className="font-medium">{getLastLoginDate()}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
