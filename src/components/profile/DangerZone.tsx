import { useState } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function DangerZone() {
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const { user, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (confirmText !== "DELETE") return;
    deleteAccount();
    navigate("/auth");
  };

  return (
    <>
      <div className="rounded-2xl overflow-hidden bg-white border border-red-200 shadow-sm">
        <div className="px-6 py-5 border-b border-red-100">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} className="text-red-500" />
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-wider">Danger Zone</h2>
          </div>
        </div>

        <div className="px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">Delete Account</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Permanently delete your CyberGuard account and all associated data including your risk scores,
              completed tips, and profile information. This action cannot be undone.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-all flex-shrink-0"
          >
            <Trash2 size={14} />
            Delete Account
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-md rounded-2xl p-6 z-10 bg-white border border-red-200 shadow-2xl">
            <button
              onClick={() => { setShowModal(false); setConfirmText(""); }}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-gray-100 transition-colors"
            >
              <X size={16} />
            </button>

            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-red-100 border border-red-200">
              <AlertTriangle size={22} className="text-red-500" />
            </div>

            <h3 className="text-lg font-black text-slate-800 mb-2">Delete Account?</h3>
            <p className="text-sm text-slate-500 mb-5 leading-relaxed">
              This will permanently delete <span className="text-slate-800 font-semibold">{user?.email}</span> and
              all your data. This action <span className="text-red-500 font-semibold">cannot be undone</span>.
            </p>

            <div className="mb-4">
              <label className="text-xs text-slate-500 font-mono uppercase tracking-wider block mb-2">
                Type <span className="text-red-500 font-bold">DELETE</span> to confirm
              </label>
              <input
                type="text"
                value={confirmText}
                onChange={e => setConfirmText(e.target.value)}
                placeholder="DELETE"
                className="w-full px-3 py-2.5 rounded-xl text-sm text-slate-800 outline-none transition-all font-mono bg-gray-50 border border-red-200"
                onFocus={e => e.currentTarget.style.boxShadow = "0 0 0 3px rgba(239,68,68,0.1)"}
                onBlur={e => e.currentTarget.style.boxShadow = "none"}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setShowModal(false); setConfirmText(""); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-500 border border-gray-200 hover:bg-gray-50 hover:text-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={confirmText !== "DELETE"}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2"
                style={{
                  background: confirmText === "DELETE" ? "#ef4444" : "rgba(239,68,68,0.2)",
                  opacity: confirmText === "DELETE" ? 1 : 0.5,
                  cursor: confirmText === "DELETE" ? "pointer" : "not-allowed",
                  boxShadow: confirmText === "DELETE" ? "0 2px 8px rgba(239,68,68,0.3)" : "none",
                }}
              >
                <Trash2 size={14} />
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
