import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Store, TrendingUp, Users, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Store,
    title: "Votre propre boutique",
    description: "Créez et personnalisez votre boutique en ligne en quelques clics",
  },
  {
    icon: Users,
    title: "Des millions de clients",
    description: "Accédez à notre large base de clients actifs",
  },
  {
    icon: TrendingUp,
    title: "Outils de vente",
    description: "Bénéficiez d'outils marketing et analytiques performants",
  },
  {
    icon: Shield,
    title: "Paiements sécurisés",
    description: "Transactions 100% sécurisées avec paiement garanti",
  },
];

const steps = [
  "Inscrivez-vous gratuitement",
  "Complétez votre profil vendeur",
  "Ajoutez vos produits",
  "Commencez à vendre !",
];

const requirements = [
  "Pièce d'identité valide",
  "Numéro de téléphone",
  "Informations bancaires ou Mobile Money",
  "Photos des produits à vendre",
];

export default function DevenirVendeur() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Devenez Vendeur sur KOM-B</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Développez votre business avec la marketplace leader
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register?type=seller">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                Commencer maintenant
              </Button>
            </Link>
            <Link to="/service-client">
              <Button size="lg" variant="outline">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center mb-2">
                    <Icon className="h-6 w-6 text-orange-500" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Steps */}
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Comment ça marche ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  {index + 1}
                </div>
                <p className="font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-bold mb-6">Pré-requis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requirements.map((req, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Check className="h-4 w-4 text-green-600" />
                </div>
                <span>{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 bg-orange-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Prêt à commencer ?</h2>
          <p className="text-muted-foreground mb-6">
            Rejoignez des milliers de vendeurs qui font confiance à KOM-B
          </p>
          <Link to="/register?type=seller">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Créer mon compte vendeur
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
