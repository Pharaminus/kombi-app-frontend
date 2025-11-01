import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Bike, Wallet, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Wallet,
    title: "Revenus attractifs",
    description: "Gagnez selon vos disponibilités avec des tarifs compétitifs",
  },
  {
    icon: Clock,
    title: "Horaires flexibles",
    description: "Travaillez quand vous voulez, à votre rythme",
  },
  {
    icon: MapPin,
    title: "Zone de travail",
    description: "Choisissez votre zone de livraison préférée",
  },
  {
    icon: Bike,
    title: "Support complet",
    description: "Assistance et formation continues pour réussir",
  },
];

const requirements = [
  "Avoir au moins 18 ans",
  "Posséder un véhicule (moto, voiture, vélo)",
  "Permis de conduire valide (si véhicule motorisé)",
  "Smartphone avec connexion internet",
  "Casier judiciaire vierge",
];

const steps = [
  "Remplissez le formulaire",
  "Validation de votre profil",
  "Formation en ligne",
  "Commencez les livraisons",
];

export default function DevenirLivreur() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Devenez Livreur KOM-B</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Gagnez de l'argent en livrant avec des horaires flexibles
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register?type=delivery">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                Postuler maintenant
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

        {/* Earnings */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-8 mb-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Jusqu'à 200 000 FCFA/mois</h2>
            <p className="text-orange-100">En fonction de votre activité</p>
          </div>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Comment devenir livreur ?</h2>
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
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Conditions requises</h2>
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

        {/* FAQ */}
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Questions fréquentes</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Combien puis-je gagner ?</h3>
              <p className="text-muted-foreground">
                Vos revenus dépendent du nombre de livraisons effectuées. En moyenne, nos livreurs gagnent entre 100 000 et 200 000 FCFA par mois.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Quand suis-je payé ?</h3>
              <p className="text-muted-foreground">
                Les paiements sont effectués chaque semaine par virement bancaire ou Mobile Money.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Dois-je avoir un véhicule ?</h3>
              <p className="text-muted-foreground">
                Oui, vous devez posséder votre propre véhicule (moto, voiture, vélo).
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-orange-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Prêt à commencer ?</h2>
          <p className="text-muted-foreground mb-6">
            Rejoignez notre équipe de livreurs dès aujourd'hui
          </p>
          <Link to="/register?type=delivery">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Postuler maintenant
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
