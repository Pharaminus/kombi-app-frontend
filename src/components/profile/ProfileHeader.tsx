import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";

export function ProfileHeader() {
  const { user } = useAuth();

  const getInitials = () => {
    if (user?.first_name && user?.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();
    }
    return user?.email?.[0].toUpperCase() || "U";
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center gap-6">
        <div className="relative">
          <Avatar className="h-24 w-24">
            <AvatarImage src={user?.avatar} alt={`${user?.first_name} ${user?.last_name}`} />
            <AvatarFallback className="bg-orange-500 text-white text-2xl">
              {getInitials()}
            </AvatarFallback>
          </Avatar>
          <Button
            size="icon"
            className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-orange-500 hover:bg-orange-600"
            data-testid="button-change-avatar"
          >
            <Camera className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">{user?.first_name} {user?.last_name}</h2>
            <Badge variant="outline" className="text-green-600 border-green-600">
              ✓ Vérifié
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1">{user?.phone || user?.email}</p>
        </div>
      </div>
    </div>
  );
}
