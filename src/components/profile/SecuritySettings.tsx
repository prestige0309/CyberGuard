import { useState } from "react";
import { Shield, Smartphone, Key, Monitor, ToggleLeft, ToggleRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function SecuritySettings() {
  const { user, updateUser } = useAuth();
  const [twoFA, setTwoFA] = useState(user?.twoFactorEnabled || false);

  const handleToggle2FA = () => {
    const next = !twoFA;
    setTwoFA(next);
    updateUser({ twoFactorEnabled: next });
    toast.success(next ? "Two-factor authentication enabled!" : "Two-factor authentication disabled.", {
      description: next ? "Your account is now more secure." : "Consider re-enabling for better security.",
    });
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-blue-900" />
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Security Settings</h2>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {/* Password */}
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-100 border border-blue-200">
              <Key size={16} className="text-blue-900" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Password</div>
              <div className="text-xs text-slate-400 mt-0.5">Last changed: Never (use a strong password)</div>
            </div>
          </div>
          <button
            onClick={() => toast.info("Password change coming soon!", { description: "This feature will be available in a future update." })}
            className="text-xs font-semibold text-blue-900 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors flex-shrink-0"
          >
            Change
          </button>
        </div>

        {/* 2FA */}
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: twoFA ? "rgb(220,252,231)" : "rgb(249,250,251)",
                border: `1px solid ${twoFA ? "rgb(187,247,208)" : "rgb(229,231,235)"}`,
              }}
            >
              <Smartphone size={16} style={{ color: twoFA ? "#16a34a" : "#94a3b8" }} />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Two-Factor Authentication</div>
              <div className="text-xs mt-0.5" style={{ color: twoFA ? "#16a34a" : "#94a3b8" }}>
                {twoFA ? "Enabled — Your account is protected" : "Disabled — Highly recommended"}
              </div>
            </div>
          </div>
          <button
            onClick={handleToggle2FA}
            className="flex items-center gap-2 transition-colors flex-shrink-0"
          >
            {twoFA ? (
              <ToggleRight size={32} className="text-green-600" />
            ) : (
              <ToggleLeft size={32} className="text-slate-300" />
            )}
          </button>
        </div>

        {/* Active Sessions */}
        <div className="px-6 py-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-100 border border-purple-200">
              <Monitor size={16} className="text-purple-700" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Active Sessions</div>
              <div className="text-xs text-slate-400 mt-0.5">Devices currently logged in</div>
            </div>
          </div>

          <div className="ml-12 rounded-xl p-3 flex items-center justify-between bg-gray-50 border border-gray-200">
            <div>
              <div className="text-xs font-semibold text-slate-800">Current Browser</div>
              <div className="text-xs text-slate-400">This device · Active now</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
