import { ShoppingBag, Heart, Package, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface EmptyStateProps {
  type: "cart" | "wishlist" | "orders" | "search";
  title?: string;
  description?: string;
  actionLabel?: string;
  actionPath?: string;
}

const defaultConfigs = {
  cart: {
    icon: ShoppingBag,
    title: "Votre panier est vide",
    description: "Ajoutez des produits à votre panier pour commencer vos achats",
    actionLabel: "Continuer mes achats",
    actionPath: "/products",
  },
  wishlist: {
    icon: Heart,
    title: "Votre liste de souhaits est vide",
    description: "Enregistrez vos produits préférés pour plus tard",
    actionLabel: "Découvrir des produits",
    actionPath: "/products",
  },
  orders: {
    icon: Package,
    title: "Aucune commande",
    description: "Vous n'avez pas encore passé de commande",
    actionLabel: "Commencer à magasiner",
    actionPath: "/products",
  },
  search: {
    icon: Search,
    title: "Aucun résultat trouvé",
    description: "Essayez de modifier vos critères de recherche",
    actionLabel: "Réinitialiser les filtres",
    actionPath: "/products",
  },
};

export function EmptyState({
  type,
  title,
  description,
  actionLabel,
  actionPath,
}: EmptyStateProps) {
  const navigate = useNavigate();
  const config = defaultConfigs[type];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center" data-testid={`empty-state-${type}`}>
      <div className="rounded-full bg-muted p-6 mb-4">
        <Icon className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold mb-2">
        {title || config.title}
      </h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        {description || config.description}
      </p>
      <Button
        onClick={() => navigate(actionPath || config.actionPath)}
        size="lg"
        data-testid={`button-${type}-action`}
      >
        {actionLabel || config.actionLabel}
      </Button>
    </div>
  );
}
