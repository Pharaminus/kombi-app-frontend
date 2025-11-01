import { Link, useLocation } from "react-router-dom";
import {
  Heart,
  Clock,
  Settings,
  Globe,
  KeyRound,
  BookOpen,
  RotateCcw,
  HelpCircle,
  Info,
  Store,
  Truck,
  Trash2,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";

const menuItems = [
  {
    group: "Navigation",
    items: [
      { icon: Heart, label: "Liste de souhaits", href: "/wishlist" },
      { icon: Clock, label: "Consulter récemment", href: "/recently-viewed" },
    ],
  },
  {
    group: "Paramètres",
    items: [
      { icon: Globe, label: "Langues", href: "/profile/languages" },
      { icon: KeyRound, label: "Réinitialiser Mot De Passe", href: "/profile/reset-password" },
      { icon: BookOpen, label: "Guide Utilisateur", href: "/guide-utilisateur" },
      { icon: RotateCcw, label: "Politique de Retour", href: "/politique-retour" },
      { icon: HelpCircle, label: "FAQ", href: "/faq" },
      { icon: Info, label: "À Propos De KOM-B", href: "/about" },
      { icon: Store, label: "Devenir Vendeur", href: "/devenir-vendeur" },
      { icon: Truck, label: "Devenir Livreur", href: "/devenir-livreur" },
      { icon: Trash2, label: "Supprimer Mon Compte", href: "/profile/delete-account", className: "text-destructive" },
    ],
  },
];

export function ProfileSidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border p-4">
      {menuItems.map((group, idx) => (
        <div key={group.group}>
          {idx > 0 && <Separator className="my-4" />}
          <div className="space-y-1">
            {group.group === "Paramètres" && (
              <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-3">
                {group.group}
              </h3>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Button
                    variant="ghost"
                    className={`w-full justify-start ${
                      isActive ? "bg-orange-50 text-orange-500" : ""
                    } ${item.className || ""}`}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
      <Separator className="my-4" />
      <Button
        variant="ghost"
        className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
        onClick={handleLogout}
        data-testid="button-sidebar-logout"
      >
        <LogOut className="mr-2 h-4 w-4" />
        Déconnexion
      </Button>
    </div>
  );
}
