import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    category: "Commandes",
    questions: [
      {
        q: "Comment passer une commande ?",
        a: "Pour passer une commande, ajoutez simplement les produits souhaités à votre panier, puis cliquez sur 'Passer commande'. Suivez les étapes pour renseigner vos informations de livraison et de paiement.",
      },
      {
        q: "Puis-je modifier ma commande après l'avoir passée ?",
        a: "Vous pouvez modifier votre commande dans les 30 minutes suivant sa validation. Après ce délai, contactez notre service client pour toute modification.",
      },
      {
        q: "Comment suivre ma commande ?",
        a: "Rendez-vous dans 'Mes Commandes' depuis votre profil. Cliquez sur le numéro de commande pour voir les détails et le suivi en temps réel.",
      },
    ],
  },
  {
    category: "Paiement",
    questions: [
      {
        q: "Quels sont les moyens de paiement acceptés ?",
        a: "Nous acceptons les cartes bancaires (Visa, Mastercard), Mobile Money (MTN, Orange), et le paiement à la livraison.",
      },
      {
        q: "Le paiement en ligne est-il sécurisé ?",
        a: "Oui, toutes nos transactions sont sécurisées et cryptées. Nous utilisons les dernières technologies de sécurité pour protéger vos données.",
      },
    ],
  },
  {
    category: "Livraison",
    questions: [
      {
        q: "Quels sont les délais de livraison ?",
        a: "Les délais de livraison varient selon votre localisation : 24-48h pour les grandes villes, 3-5 jours pour les autres zones.",
      },
      {
        q: "La livraison est-elle gratuite ?",
        a: "La livraison est gratuite pour toute commande supérieure à 10 000 FCFA. En dessous, des frais de 1 000 FCFA s'appliquent.",
      },
      {
        q: "Que faire si je ne suis pas disponible lors de la livraison ?",
        a: "Le livreur vous contactera avant de passer. Si vous n'êtes pas disponible, vous pouvez reprogrammer la livraison depuis votre espace commandes.",
      },
    ],
  },
  {
    category: "Retours & Remboursements",
    questions: [
      {
        q: "Quelle est la politique de retour ?",
        a: "Vous disposez de 14 jours pour retourner un produit s'il ne vous convient pas, dans son emballage d'origine et en parfait état.",
      },
      {
        q: "Comment obtenir un remboursement ?",
        a: "Une fois votre retour accepté, le remboursement est effectué sous 7 jours ouvrables sur votre moyen de paiement initial.",
      },
    ],
  },
  {
    category: "Compte",
    questions: [
      {
        q: "Comment créer un compte ?",
        a: "Cliquez sur 'Inscription' en haut de la page, renseignez vos informations et validez votre email.",
      },
      {
        q: "J'ai oublié mon mot de passe, que faire ?",
        a: "Cliquez sur 'Mot de passe oublié' sur la page de connexion. Vous recevrez un email pour réinitialiser votre mot de passe.",
      },
    ],
  },
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.questions.length > 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Foire Aux Questions (FAQ)</h1>
          <p className="text-muted-foreground">
            Trouvez rapidement des réponses à vos questions
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher une question..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-faq"
          />
        </div>

        {/* FAQ List */}
        <div className="space-y-6">
          {filteredFaqs.map((category) => (
            <div key={category.category} className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4">{category.category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, index) => (
                  <AccordionItem key={index} value={`${category.category}-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune question trouvée</p>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-orange-50 rounded-lg p-6 text-center">
          <h3 className="font-semibold mb-2">Vous ne trouvez pas votre réponse ?</h3>
          <p className="text-muted-foreground mb-4">
            Notre équipe est là pour vous aider
          </p>
          <a href="/service-client">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md">
              Contacter le Support
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
