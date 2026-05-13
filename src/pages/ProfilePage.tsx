import ProfileCard from "@/components/profile/ProfileCard";
import SecuritySettings from "@/components/profile/SecuritySettings";
import DangerZone from "@/components/profile/DangerZone";

export default function ProfilePage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-black text-slate-800 mb-1">My Profile</h1>
        <p className="text-sm text-slate-500">Manage your personal information and security settings.</p>
      </div>

      <ProfileCard />
      <SecuritySettings />
      <DangerZone />
    </div>
  );
}
