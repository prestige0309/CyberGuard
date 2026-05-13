import { useState, useCallback } from "react";

interface ValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  patternMessage?: string;
  custom?: (value: string, allValues?: Record<string, string>) => string | null;
}

interface FieldConfig {
  [field: string]: ValidationRules;
}

type FormValues = Record<string, string>;
type FormErrors = Record<string, string>;
type FormTouched = Record<string, boolean>;

function validateField(
  name: string,
  value: string,
  rules: ValidationRules,
  allValues: FormValues
): string {
  if (rules.required && !value.trim()) {
    return `${name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, " $1").trim()} is required.`;
  }
  if (rules.minLength && value.length < rules.minLength) {
    return `Must be at least ${rules.minLength} characters.`;
  }
  if (rules.maxLength && value.length > rules.maxLength) {
    return `Must be no more than ${rules.maxLength} characters.`;
  }
  if (rules.pattern && value && !rules.pattern.test(value)) {
    return rules.patternMessage || "Invalid format.";
  }
  if (rules.custom) {
    const msg = rules.custom(value, allValues);
    if (msg) return msg;
  }
  return "";
}

export function useFormValidation(
  initialValues: FormValues,
  fieldConfig: FieldConfig
) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<FormTouched>({});

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setValues(prev => ({ ...prev, [name]: value }));

      if (touched[name]) {
        const rules = fieldConfig[name];
        if (rules) {
          const error = validateField(name, value, rules, { ...values, [name]: value });
          setErrors(prev => ({ ...prev, [name]: error }));
        }
      }
    },
    [touched, fieldConfig, values]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setTouched(prev => ({ ...prev, [name]: true }));
      const rules = fieldConfig[name];
      if (rules) {
        const error = validateField(name, value, rules, values);
        setErrors(prev => ({ ...prev, [name]: error }));
      }
    },
    [fieldConfig, values]
  );

  const validateAll = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    const allTouched: FormTouched = {};
    let isValid = true;

    Object.keys(fieldConfig).forEach(name => {
      allTouched[name] = true;
      const error = validateField(name, values[name] || "", fieldConfig[name], values);
      newErrors[name] = error;
      if (error) isValid = false;
    });

    setErrors(newErrors);
    setTouched(allTouched);
    return isValid;
  }, [fieldConfig, values]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const setValue = useCallback((name: string, value: string) => {
    setValues(prev => ({ ...prev, [name]: value }));
  }, []);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset,
    setValue,
  };
}

export function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
  bg: string;
  width: string;
} {
  if (!password) return { score: 0, label: "", color: "#ef4444", bg: "#450a0a", width: "0%" };

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  const levels = [
    { label: "Weak", color: "#ef4444", bg: "#450a0a", width: "20%" },
    { label: "Fair", color: "#f59e0b", bg: "#451a03", width: "45%" },
    { label: "Good", color: "#eab308", bg: "#422006", width: "65%" },
    { label: "Strong", color: "#10b981", bg: "#022c22", width: "85%" },
    { label: "Very Strong", color: "#00d4ff", bg: "#0c2a33", width: "100%" },
  ];

  const level = levels[Math.min(score, 4)];
  return { score, ...level };
}
