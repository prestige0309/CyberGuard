import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, AlertCircle } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface LoginFormProps {
  onToggle: () => void;
}

export default function LoginForm({ onToggle }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useFormValidation(
    { email: "", password: "" },
    {
      email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        patternMessage: "Please enter a valid email address.",
      },
      password: { required: true, minLength: 6 },
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    const result = await login(values.email, values.password);
    if (result.success) {
      toast.success("Welcome back! 🛡️", { description: "Login successful." });
      navigate("/dashboard");
    } else {
      toast.error(result.error || "Login failed", {
        description: "Please check your credentials and try again.",
      });
    }
  };

  const inputBase = "w-full py-3 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 bg-gray-50";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
          Email Address
        </label>
        <div className="relative">
          <Mail
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="you@example.com"
            autoComplete="email"
            className={`${inputBase} pl-10 pr-4`}
            style={{
              border: `1px solid ${touched.email && errors.email ? "rgba(239,68,68,0.5)" : "rgb(229,231,235)"}`,
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)";
            }}
            onBlurCapture={e => {
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
        {touched.email && errors.email && (
          <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} />
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Password
          </label>
          <button
            type="button"
            className="text-xs text-blue-600 hover:text-blue-900 transition-colors"
          >
            Forgot Password?
          </button>
        </div>
        <div className="relative">
          <Lock
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="••••••••••"
            autoComplete="current-password"
            className={`${inputBase} pl-10 pr-11`}
            style={{
              border: `1px solid ${touched.password && errors.password ? "rgba(239,68,68,0.5)" : "rgb(229,231,235)"}`,
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)";
            }}
            onBlurCapture={e => {
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {touched.password && errors.password && (
          <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} />
            {errors.password}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="remember"
          className="w-4 h-4 rounded accent-blue-900"
        />
        <label htmlFor="remember" className="text-xs text-slate-500">
          Remember me for 30 days
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-2"
        style={{
          background: isLoading ? "rgba(30,58,138,0.5)" : "rgb(30,58,138)",
          color: "white",
          boxShadow: isLoading ? "none" : "0 2px 8px rgba(30,58,138,0.3)",
        }}
      >
        {isLoading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Authenticating...
          </>
        ) : (
          "Sign In Securely"
        )}
      </button>

      <p className="text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={onToggle}
          className="text-blue-600 hover:text-blue-900 transition-colors font-semibold"
        >
          Create Account
        </button>
      </p>
    </form>
  );
}
