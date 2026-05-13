import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PasswordStrengthMeter from "./PasswordStrengthMeter";

interface SignupFormProps {
  onToggle: () => void;
}

export default function SignupForm({ onToggle }: SignupFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const { signup, isLoading } = useAuth();
  const navigate = useNavigate();

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useFormValidation(
    { fullName: "", email: "", password: "", confirmPassword: "" },
    {
      fullName: { required: true, minLength: 2 },
      email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        patternMessage: "Please enter a valid email address.",
      },
      password: { required: true, minLength: 8 },
      confirmPassword: {
        required: true,
        custom: (value, all) =>
          all?.password && value !== all.password ? "Passwords do not match." : null,
      },
    }
  );

  const passwordsMatch =
    values.confirmPassword.length > 0 && values.password === values.confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;
    if (!agreed) {
      toast.error("Please agree to the Terms of Service to continue.");
      return;
    }

    const result = await signup(values.fullName, values.email, values.password);
    if (result.success) {
      toast.success("Account created successfully! 🎉", {
        description: "Welcome to CyberGuard — your digital security journey begins now.",
      });
      navigate("/dashboard");
    } else {
      toast.error(result.error || "Signup failed");
    }
  };

  const inputBase = "w-full py-3 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 bg-gray-50";

  const inputStyle = (field: string) => ({
    border: `1px solid ${touched[field] && errors[field] ? "rgba(239,68,68,0.5)" : "rgb(229,231,235)"}`,
  });

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)";
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Full Name */}
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
          Full Name
        </label>
        <div className="relative">
          <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            name="fullName"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Alex Johnson"
            autoComplete="name"
            className={`${inputBase} pl-10 pr-4`}
            style={inputStyle("fullName")}
            onFocus={handleFocus}
            onBlurCapture={handleBlurCapture}
          />
        </div>
        {touched.fullName && errors.fullName && (
          <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} />{errors.fullName}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
          Email Address
        </label>
        <div className="relative">
          <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="you@example.com"
            autoComplete="email"
            className={`${inputBase} pl-10 pr-4`}
            style={inputStyle("email")}
            onFocus={handleFocus}
            onBlurCapture={handleBlurCapture}
          />
        </div>
        {touched.email && errors.email && (
          <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} />{errors.email}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
          Password
        </label>
        <div className="relative">
          <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Min. 8 characters"
            autoComplete="new-password"
            className={`${inputBase} pl-10 pr-11`}
            style={inputStyle("password")}
            onFocus={handleFocus}
            onBlurCapture={handleBlurCapture}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <PasswordStrengthMeter password={values.password} />
        {touched.password && errors.password && (
          <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} />{errors.password}
          </p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
          Confirm Password
        </label>
        <div className="relative">
          <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type={showConfirm ? "text" : "password"}
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Repeat your password"
            autoComplete="new-password"
            className={`${inputBase} pl-10 pr-11`}
            style={inputStyle("confirmPassword")}
            onFocus={handleFocus}
            onBlurCapture={handleBlurCapture}
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
            {values.confirmPassword && (
              passwordsMatch
                ? <CheckCircle size={14} className="text-green-600" />
                : <AlertCircle size={14} className="text-red-500" />
            )}
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="text-slate-400 hover:text-slate-700 transition-colors"
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        {touched.confirmPassword && errors.confirmPassword && (
          <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500">
            <AlertCircle size={11} />{errors.confirmPassword}
          </p>
        )}
      </div>

      {/* Terms */}
      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="terms"
          checked={agreed}
          onChange={e => setAgreed(e.target.checked)}
          className="w-4 h-4 mt-0.5 accent-blue-900 flex-shrink-0"
        />
        <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed">
          I agree to the{" "}
          <button type="button" className="text-blue-600 hover:text-blue-900 transition-colors">
            Terms of Service
          </button>{" "}
          and{" "}
          <button type="button" className="text-blue-600 hover:text-blue-900 transition-colors">
            Privacy Policy
          </button>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-300 flex items-center justify-center gap-2 mt-1"
        style={{
          background: isLoading
            ? "rgba(126,34,206,0.5)"
            : "linear-gradient(135deg, rgb(126,34,206), rgb(30,58,138))",
          boxShadow: isLoading ? "none" : "0 2px 8px rgba(126,34,206,0.3)",
        }}
      >
        {isLoading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating Account...
          </>
        ) : (
          "Create Account →"
        )}
      </button>

      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onToggle}
          className="text-blue-600 hover:text-blue-900 transition-colors font-semibold"
        >
          Sign In
        </button>
      </p>
    </form>
  );
}
