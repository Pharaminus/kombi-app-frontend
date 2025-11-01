import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Bell, User, Menu, Heart, Package, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchBar } from "@/components/ecommerce/SearchBar";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { CartDropdown } from "./CartDropdown";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo.png";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Produits", href: "/products" },
  { name: "Catégories", href: "/categories" },
  { name: "Commandes", href: "/orders" },
  { name: "Aide", href: "/faq" },
  { name: "Contact", href: "/service-client" },
];

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { cart } = useCart();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 text-white py-2.5 px-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 animate-pulse">
            <span className="text-lg">📱</span>
            <span className="font-medium">Téléchargez l'application KOM-B</span>
            <span className="hidden sm:inline text-xs bg-white/20 px-2 py-0.5 rounded-full">Nouveau</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/devenir-vendeur" className="hover:text-orange-100 transition-colors font-medium">
              Devenir Vendeur
            </Link>
            <Link to="/devenir-livreur" className="hover:text-orange-100 transition-colors font-medium">
              Devenir Livreur
            </Link>
            <Link to="/aide" className="hover:text-orange-100 transition-colors font-medium">
              Aide
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" data-testid="link-home">
            <img 
              src={logo} 
              alt="KOM-B" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:block flex-1 max-w-2xl">
            <SearchBar />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            {isAuthenticated && (
              <Link to="/wishlist">
                <Button variant="ghost" size="icon" data-testid="button-wishlist">
                  <Heart className="h-5 w-5" />
                </Button>
              </Link>
            )}

            {/* Notifications */}
            {isAuthenticated && <NotificationsDropdown />}

            {/* Cart */}
            <CartDropdown itemsCount={cartItemsCount} />

            {/* User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="flex items-center gap-2 hover:bg-orange-50" 
                    data-testid="button-user-menu"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold shadow-md">
                      {user?.first_name?.[0]?.toUpperCase() || user?.email?.[0].toUpperCase()}
                    </div>
                    <div className="hidden lg:flex flex-col items-start">
                      <span className="text-sm font-semibold">{user?.first_name || 'Mon compte'}</span>
                      <span className="text-xs text-muted-foreground">Mon profil</span>
                    </div>
                    <ChevronDown className="h-4 w-4 hidden lg:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                        {user?.first_name?.[0]?.toUpperCase() || user?.email?.[0].toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{user?.first_name} {user?.last_name}</p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer py-2">
                      <User className="mr-3 h-4 w-4 text-orange-500" />
                      <span className="font-medium">Mon Profil</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="cursor-pointer py-2">
                      <Package className="mr-3 h-4 w-4 text-orange-500" />
                      <span className="font-medium">Mes Commandes</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/wishlist" className="cursor-pointer py-2">
                      <Heart className="mr-3 h-4 w-4 text-orange-500" />
                      <span className="font-medium">Liste de Souhaits</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/recently-viewed" className="cursor-pointer py-2">
                      <ShoppingCart className="mr-3 h-4 w-4 text-orange-500" />
                      <span className="font-medium">Récemment Consultés</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={handleLogout} 
                    className="text-red-600 cursor-pointer py-2 font-medium" 
                    data-testid="button-logout"
                  >
                    Déconnexion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="outline" size="sm" className="border-orange-200 hover:bg-orange-50" data-testid="button-login">
                    Connexion
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 shadow-md" data-testid="button-register">
                    Inscription
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <nav className="flex flex-col gap-4 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="text-lg font-medium hover:text-orange-500"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden mt-4">
          <SearchBar />
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="hidden md:block border-t">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 py-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                  location.pathname === item.href ? "text-orange-500" : "text-gray-700"
                }`}
                data-testid={`link-nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

// Export par défaut pour compatibilité
export default Header;
