import { createContext, useContext, useReducer, useEffect, useCallback } from "react";
import type { ReactNode } from "react";

export interface User {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  bio: string;
  twoFactorEnabled: boolean;
  avatarColor: string;
  avatarEmoji: string;
  lastLogin: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

type AuthAction =
  | { type: "LOGIN"; payload: User }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; payload: Partial<User> }
  | { type: "SET_LOADING"; payload: boolean };

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (fullName: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  deleteAccount: () => void;
}

const AVATAR_COLORS = [
  "#00d4ff", "#7c3aed", "#10b981", "#f59e0b", "#ef4444",
  "#3b82f6", "#ec4899", "#14b8a6",
];

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false };
    case "LOGOUT":
      return { user: null, isAuthenticated: false, isLoading: false };
    case "UPDATE_USER":
      return { ...state, user: state.user ? { ...state.user, ...action.payload } : null };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getStoredUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem("cyberguard_users") || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem("cyberguard_users", JSON.stringify(users));
}

function getStoredSession(): User | null {
  try {
    const token = localStorage.getItem("cyberguard_token");
    if (!token) return null;
    const userId = atob(token).split("|")[0];
    const users = getStoredUsers();
    return users.find(u => u.id === userId) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const session = getStoredSession();
    if (session) {
      const updated = { ...session, lastLogin: new Date().toISOString() };
      dispatch({ type: "LOGIN", payload: updated });
    } else {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    dispatch({ type: "SET_LOADING", payload: true });
    await new Promise(r => setTimeout(r, 1500));

    const users = getStoredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      dispatch({ type: "SET_LOADING", payload: false });
      return { success: false, error: "No account found with this email address." };
    }

    if (user.passwordHash !== simpleHash(password)) {
      dispatch({ type: "SET_LOADING", payload: false });
      return { success: false, error: "Incorrect password. Please try again." };
    }

    const updated = { ...user, lastLogin: new Date().toISOString() };
    const allUsers = users.map(u => u.id === updated.id ? updated : u);
    saveUsers(allUsers);

    const token = btoa(`${user.id}|${Date.now()}`);
    localStorage.setItem("cyberguard_token", token);

    dispatch({ type: "LOGIN", payload: updated });
    return { success: true };
  }, []);

  const signup = useCallback(async (fullName: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    dispatch({ type: "SET_LOADING", payload: true });
    await new Promise(r => setTimeout(r, 1500));

    const users = getStoredUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      dispatch({ type: "SET_LOADING", payload: false });
      return { success: false, error: "An account with this email already exists." };
    }

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      fullName,
      email,
      passwordHash: simpleHash(password),
      createdAt: new Date().toISOString(),
      bio: "",
      twoFactorEnabled: false,
      avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      avatarEmoji: "",
      lastLogin: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);
    const token = btoa(`${newUser.id}|${Date.now()}`);
    localStorage.setItem("cyberguard_token", token);

    dispatch({ type: "LOGIN", payload: newUser });
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("cyberguard_token");
    dispatch({ type: "LOGOUT" });
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    if (!state.user) return;
    const updated = { ...state.user, ...updates };
    const users = getStoredUsers();
    saveUsers(users.map(u => u.id === updated.id ? updated : u));
    dispatch({ type: "UPDATE_USER", payload: updates });
  }, [state.user]);

  const deleteAccount = useCallback(() => {
    if (!state.user) return;
    const users = getStoredUsers().filter(u => u.id !== state.user!.id);
    saveUsers(users);
    localStorage.removeItem("cyberguard_token");
    localStorage.removeItem("cyberguard_quiz_result");
    localStorage.removeItem("cyberguard_completed_tips");
    dispatch({ type: "LOGOUT" });
  }, [state.user]);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, updateUser, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
