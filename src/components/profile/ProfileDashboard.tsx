import { Link } from "react-router-dom";
import { Package, MessageCircle, Star, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const dashboardCards = [
  {
    title: "Commandes",
    icon: Package,
    count: 5,
    href: "/orders",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    title: "Service Client",
    icon: MessageCircle,
    count: 0,
    href: "/service-client",
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    title: "En Attente De Commentaire",
    icon: Star,
    count: 2,
    href: "/orders?pending_review=true",
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
  },
  {
    title: "Retour & Remboursement",
    icon: RotateCcw,
    count: 0,
    href: "/returns",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
  },
];

export function ProfileDashboard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {dashboardCards.map((card) => {
        const Icon = card.icon;
        return (
          <Link key={card.title} to={card.href} data-testid={`card-${card.title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className={`w-12 h-12 rounded-lg ${card.bgColor} flex items-center justify-center mb-3`}>
                  <Icon className={`h-6 w-6 ${card.color}`} />
                </div>
                <CardTitle className="text-base font-medium">
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {card.count > 0 && (
                  <Badge variant="secondary" className="bg-orange-500 text-white">
                    {card.count}
                  </Badge>
                )}
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
