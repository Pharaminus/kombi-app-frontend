import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { ProfileDashboard } from "@/components/profile/ProfileDashboard";

export default function Profile() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <ProfileSidebar />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          <ProfileHeader />
          <ProfileDashboard />
        </div>
      </div>
    </div>
  );
}
