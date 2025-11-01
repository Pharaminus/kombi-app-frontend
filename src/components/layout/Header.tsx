import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NotificationsList } from "@/pages/Notifications/NotificationsList";
import { Home, ShoppingCart, Bell, User, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { config } from "@/lib/config";
import logo from "@/assets/logo.png";

export const Header = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const notifRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Récupère le nombre de notifications non lues
  useEffect(() => {
    fetch("/api/notifications")
      .then(res => res.json())
      .then(data => {
        const unread = data.filter((n: any) => !n.read).length;
        setUnreadCount(unread);
      });
  }, [showNotifications]);

  // Ferme le panneau de notifications si on clique en dehors
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        notifRef.current &&
        !notifRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    }
    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNotifications]);

  const handleProfileClick = () => {
    navigate("/profile");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src={logo} alt={config.app.name} className="h-10 w-10" />
          <span className="text-xl font-bold text-primary hidden sm:inline">{config.app.name}</span>
        </Link>

        {/* Home Icon */}
        <Link to="/home" className="hidden md:block">
          <Button variant="ghost" size="icon" className="hover:bg-primary/10">
            <Home className="h-5 w-5 text-primary" />
          </Button>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Que recherchez-vous aujourd'hui ?"
            className="w-full pl-9 border-primary/20 focus:border-primary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10 relative">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                0
              </span>
            </Button>
          </Link>
          <div className="relative" ref={notifRef}>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-primary/10 relative"
              onClick={() => setShowNotifications((v) => !v)}
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5 text-primary" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 z-50 w-[400px]">
                <NotificationsList />
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-primary/10 rounded-full"
            onClick={handleProfileClick}
            aria-label="Profil utilisateur"
          >
            <User className="h-5 w-5 text-primary" />
          </Button>
        </div>
      </div>
    </header>
  );
};