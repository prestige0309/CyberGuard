interface Props {
  password: string;
}

import { getPasswordStrength } from "@/hooks/useFormValidation";

export default function PasswordStrengthMeter({ password }: Props) {
  const strength = getPasswordStrength(password);
  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4, 5].map(i => (
          <div
            key={i}
            className="flex-1 h-1 rounded-full transition-all duration-400"
            style={{
              background: i <= strength.score ? strength.color : "rgb(229,231,235)",
            }}
          />
        ))}
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono" style={{ color: strength.color }}>
          {strength.label}
        </span>
        <span className="text-xs text-slate-400">
          {strength.score < 3 ? "Add symbols & numbers" : strength.score < 5 ? "Looking good!" : "Excellent!"}
        </span>
      </div>
    </div>
  );
}
