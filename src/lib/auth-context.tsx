import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "analyst" | "user";

interface User {
  name: string;
  role: UserRole;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const roleProfiles: Record<UserRole, User> = {
  admin: { name: "Alex Chen", role: "admin", email: "admin@secnet.io" },
  analyst: { name: "Sarah Kim", role: "analyst", email: "analyst@secnet.io" },
  user: { name: "James Lee", role: "user", email: "user@secnet.io" },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => setUser(roleProfiles[role]);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
