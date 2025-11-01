import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { PasswordResetForm } from "@/components/forms/PasswordResetForm";

export default function ResetPassword() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <ProfileSidebar />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <PasswordResetForm />
        </div>
      </div>
    </div>
  );
}
