import { useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";

export function NotificationsDropdown() {
  const [unreadCount] = useState(3);

  // Mock notifications - à remplacer par de vraies données de l'API
  const notifications = [
    {
      id: "1",
      title: "Commande expédiée",
      message: "Votre commande #12345 a été expédiée",
      time: "Il y a 5 min",
      read: false,
    },
    {
      id: "2",
      title: "Promotion exclusive",
      message: "20% de réduction sur les fruits et légumes",
      time: "Il y a 1h",
      read: false,
    },
    {
      id: "3",
      title: "Avis en attente",
      message: "Donnez votre avis sur votre dernière commande",
      time: "Il y a 2h",
      read: false,
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <span className="text-sm text-muted-foreground">
              {unreadCount} non lue{unreadCount > 1 ? "s" : ""}
            </span>
          )}
        </div>
        <ScrollArea className="h-[400px]">
          <div className="p-2">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <Bell className="mx-auto h-12 w-12 mb-2 opacity-20" />
                <p>Aucune notification</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 rounded-lg mb-2 cursor-pointer transition-colors ${
                    notification.read ? "hover:bg-accent" : "bg-orange-50 hover:bg-orange-100"
                  }`}
                  data-testid={`notification-${notification.id}`}
                >
                  <h4 className="font-medium text-sm mb-1">{notification.title}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{notification.message}</p>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        <div className="p-3 border-t">
          <Link to="/notifications">
            <Button variant="ghost" className="w-full" size="sm">
              Voir toutes les notifications
            </Button>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
