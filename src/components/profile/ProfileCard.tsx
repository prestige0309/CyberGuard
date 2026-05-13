import { useState } from "react";
import { Edit2, Save, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const AVATAR_COLORS = [
  "rgb(30,58,138)", "rgb(126,34,206)", "#16a34a", "#d97706", "#ef4444",
  "#3b82f6", "#ec4899", "#14b8a6",
];

export default function ProfileCard() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    bio: user?.bio || "",
  });

  const initials = user?.fullName
    ? user.fullName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const handleSave = () => {
    if (!form.fullName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    updateUser({ fullName: form.fullName.trim(), bio: form.bio.trim() });
    toast.success("Profile updated successfully!");
    setEditing(false);
  };

  const handleCancel = () => {
    setForm({ fullName: user?.fullName || "", bio: user?.bio || "" });
    setEditing(false);
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm">
      {/* Banner */}
      <div
        className="h-24 relative"
        style={{
          background: "linear-gradient(135deg, rgb(30,58,138), rgb(126,34,206))",
        }}
      />

      <div className="px-6 pb-6">
        {/* Avatar */}
        <div className="flex items-end justify-between -mt-8 mb-4">
          <div className="relative">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black border-4 border-white text-white shadow-md"
              style={{
                background: user?.avatarColor || "rgb(30,58,138)",
              }}
            >
              {initials}
            </div>
          </div>

          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-blue-900 border border-blue-200 hover:bg-blue-50 transition-colors"
            >
              <Edit2 size={14} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-slate-500 hover:text-slate-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <X size={14} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-white border border-blue-900 transition-colors btn-primary"
              >
                <Save size={14} />
                Save
              </button>
            </div>
          )}
        </div>

        {/* Name & email */}
        {editing ? (
          <div className="space-y-3 mb-4">
            <div>
              <label className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl text-sm text-slate-800 outline-none transition-all bg-gray-50 border border-gray-200"
                onFocus={e => {
                  e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)";
                }}
                onBlur={e => e.currentTarget.style.boxShadow = "none"}
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1.5">
                Bio
              </label>
              <textarea
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                rows={3}
                placeholder="Tell us about yourself..."
                className="w-full px-3 py-2.5 rounded-xl text-sm text-slate-800 outline-none resize-none transition-all bg-gray-50 border border-gray-200"
                onFocus={e => {
                  e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)";
                }}
                onBlur={e => e.currentTarget.style.boxShadow = "none"}
              />
            </div>
          </div>
        ) : (
          <div className="mb-4">
            <h2 className="text-xl font-black text-slate-800">{user?.fullName}</h2>
            <p className="text-sm text-slate-500 mt-0.5">{user?.email}</p>
            {user?.bio && (
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{user.bio}</p>
            )}
          </div>
        )}

        {/* Avatar color picker */}
        <div>
          <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2">Avatar Color</p>
          <div className="flex gap-2 flex-wrap">
            {AVATAR_COLORS.map(color => (
              <button
                key={color}
                onClick={() => updateUser({ avatarColor: color })}
                className="w-6 h-6 rounded-full border-2 transition-all duration-200 hover:scale-110"
                style={{
                  background: color,
                  borderColor: user?.avatarColor === color ? "rgb(30,58,138)" : "transparent",
                  boxShadow: user?.avatarColor === color ? `0 0 0 2px white, 0 0 0 3px ${color}` : "none",
                }}
                aria-label={`Set avatar color to ${color}`}
              />
            ))}
          </div>
        </div>

        {/* Member info */}
        <div className="mt-5 pt-5 border-t border-gray-100 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1">Member Since</div>
            <div className="text-sm font-semibold text-slate-800">
              {new Date(user?.createdAt || Date.now()).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1">Last Login</div>
            <div className="text-sm font-semibold text-slate-800">
              {new Date(user?.lastLogin || Date.now()).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
