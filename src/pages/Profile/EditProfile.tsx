import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { ProfileEditForm } from "@/components/forms/ProfileEditForm";
import { User } from "lucide-react";

export default function EditProfile() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <ProfileSidebar />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center">
                <User className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Modifier mon profil</h2>
                <p className="text-sm text-muted-foreground">
                  Mettez à jour vos informations personnelles
                </p>
              </div>
            </div>
            <ProfileEditForm />
          </div>
        </div>
      </div>
    </div>
  );
}
